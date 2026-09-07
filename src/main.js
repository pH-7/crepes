import "./styles.css";
import {
  createJourney,
  exportJourneyMarkdown,
  getEvidenceState,
  prepareCurrentMove,
  recordObstacle,
  recordResult,
  resizeCurrentMove,
  selectRoute,
  upgradeJourney,
} from "./engine.js";

const STORAGE_KEY = "crepes-journey-v3";
const LEGACY_KEYS = ["crepes-journey-v2", "crepes-journey-v1", "unmaze-journey-v1"];
const app = document.querySelector("#app");
let journey = loadJourney();

function render() {
  app.innerHTML = journey ? dashboardTemplate(journey) : onboardingTemplate();
  bindEvents();
}

function onboardingTemplate() {
  return `
    <main class="onboarding-shell">
      <nav class="brand-bar">
        <a class="brand" href="#" aria-label="Crêpes home"><span class="brand-mark">C</span>Crêpes</a>
        <span class="nav-note">The adaptive achievement engine</span>
      </nav>

      <section class="hero">
        <div class="eyebrow"><span></span> The Crêpes Loop</div>
        <h1>Stack evidence.<br><em>Reach anything.</em></h1>
        <p class="hero-copy">Tell Crêpes where you want to go. It compares viable routes, exposes what must be true, and gives you the strongest move your real life can support.</p>

        <form id="goal-form" class="goal-form">
          <div class="form-step active" data-step="1">
            <div class="step-count">01 / 02 · DESTINATION</div>
            <label for="ambition">What do you want to make true?</label>
            <textarea id="ambition" name="ambition" rows="3" maxlength="280" required placeholder="I want to…"></textarea>
            <div class="examples" aria-label="Example goals">
              <button type="button" data-example="I want to find my first five paying clients for a design service.">Find my first clients</button>
              <button type="button" data-example="I want to change careers and become a product designer.">Change careers</button>
              <button type="button" data-example="I want to learn conversational Japanese for a trip next year.">Learn a language</button>
            </div>
            <button class="primary-button" type="button" data-next>Define the proof <span>→</span></button>
          </div>

          <div class="form-step" data-step="2">
            <button class="back-button" type="button" data-back>← Back</button>
            <div class="step-count">02 / 02 · REALITY</div>
            <label for="startingPoint">Where are you starting from?</label>
            <textarea class="context-input" id="startingPoint" name="startingPoint" rows="2" maxlength="360" required placeholder="What have you tried? What assets, access, experience, or obstacles already exist?"></textarea>
            <label for="evidence">What observable evidence would mean “done”?</label>
            <input id="evidence" name="evidence" required placeholder="A payment received, a certificate earned, a result measured…" />
            <div class="form-grid">
              <div>
                <label class="small-label" for="deadline">Target date</label>
                <input id="deadline" name="deadline" type="date" />
              </div>
              <div>
                <label class="small-label" for="hours">Hours available each week</label>
                <input id="hours" name="hours" type="number" min="1" max="80" value="3" />
              </div>
            </div>
            <label class="small-label" for="constraints">Constraints Crêpes must respect</label>
            <textarea id="constraints" name="constraints" rows="2" placeholder="Budget, family, health, location, commitments…"></textarea>
            <fieldset class="preference-fieldset">
              <legend>What should the first route optimize?</legend>
              <label><input type="radio" name="preference" value="confidence" checked><span><b>Confidence</b><small>Learn before committing</small></span></label>
              <label><input type="radio" name="preference" value="speed"><span><b>Speed</b><small>Reach a signal quickly</small></span></label>
              <label><input type="radio" name="preference" value="upside"><span><b>Upside</b><small>Preserve larger options</small></span></label>
            </fieldset>
            <button class="primary-button" type="submit">Generate my route lab <span>→</span></button>
            <p class="privacy-note">Private by default. Stored only in this browser.</p>
          </div>
        </form>
      </section>

      <section class="loop-manifesto" aria-label="The Crêpes Loop">
        <div><span>1</span><strong>Define</strong><small>Make success observable.</small></div>
        <i>→</i>
        <div><span>2</span><strong>Compare</strong><small>Keep multiple routes alive.</small></div>
        <i>→</i>
        <div><span>3</span><strong>Move</strong><small>Act at the bottleneck.</small></div>
        <i>→</i>
        <div><span>4</span><strong>Read</strong><small>Capture reality as evidence.</small></div>
        <i>↻</i>
        <div><span>5</span><strong>Adapt</strong><small>Earn the next decision.</small></div>
      </section>
    </main>`;
}

function dashboardTemplate(data) {
  const move = data.currentMove;
  const evidenceState = getEvidenceState(data);
  const liveRoutes = data.routeCandidates.length - data.retiredRouteIds.length;
  const evidenceEntries = data.evidenceLog.slice(0, 4);
  const historyEntries = data.routeHistory.slice(0, 4);
  return `
    <div class="app-shell">
      <aside class="sidebar">
        <a class="brand" href="#"><span class="brand-mark">C</span>Crêpes</a>
        <div class="sidebar-method"><span>THE CRÊPES LOOP</span><b>Stack evidence,<br>not tasks.</b></div>
        <div class="goal-label">Active outcome</div>
        <h2>${escapeHtml(data.input.ambition)}</h2>
        <div class="progress-block">
          <div class="progress-label"><span>Evidence state</span><strong>${escapeHtml(evidenceState.label)}</strong></div>
          <div class="evidence-track" aria-label="Evidence strength ${evidenceState.strength} of 3">${[1, 2, 3].map((level) => `<i class="${level <= evidenceState.strength ? "filled" : ""}"></i>`).join("")}</div>
          <small>${escapeHtml(evidenceState.detail)}</small>
        </div>
        <nav class="side-nav">
          <a class="active" href="#move"><span>↗</span> Best move</a>
          <a href="#routes"><span>⌁</span> Route lab</a>
          <a href="#evidence"><span>✓</span> Evidence ledger</a>
          <a href="#contract"><span>◇</span> Outcome contract</a>
        </nav>
        <div class="sidebar-actions">
          <button id="export">Export journey</button>
          <button id="reset">Start a different goal</button>
        </div>
      </aside>

      <main class="dashboard">
        <header class="dashboard-header">
          <div><div class="today">DECISION ${data.decisionNumber} · ${formatDate(new Date())}</div><h1>Your decision path</h1></div>
          <button id="open-obstacle" class="reality-button"><span>+</span> Reality changed</button>
        </header>

        <section class="loop-strip" aria-label="Current position in the Crêpes Loop">
          <span class="done">Define <b>✓</b></span><i></i>
          <span class="done">Compare <b>✓</b></span><i></i>
          <span class="active">Move <b>3</b></span><i></i>
          <span>Read <b>4</b></span><i></i>
          <span>Adapt <b>5</b></span>
        </section>

        <section id="move" class="move-card power-move">
          <div class="move-topline">
            <span class="move-route"><i></i>${escapeHtml(move.route)} · ${phaseLabel(move.phase)}</span>
            <span class="move-score" title="Fit for your stated priority, evidence value, time, effort, risk, and reversibility">DECISION FIT <strong>${move.score}</strong><small>/100</small></span>
          </div>
          <h2>${escapeHtml(move.title)}</h2>
          <p class="instruction">${escapeHtml(move.instruction)}</p>
          ${data.decisionContext.safetyNote ? `<div class="safety-boundary"><span>QUALIFIED-HUMAN BOUNDARY · ${escapeHtml(data.decisionContext.highStakesDomain)}</span><strong>${escapeHtml(data.decisionContext.safetyNote)}</strong></div>` : ""}
          <div class="decision-lens">
            <div><span>UNKNOWN TO REMOVE NOW</span><strong>${escapeHtml(data.decisionContext.bottleneck)}</strong></div>
            <div><span>WHY THIS FITS REALITY</span><strong>${escapeHtml(data.decisionContext.fitSummary)}</strong></div>
          </div>
          <div class="move-scope-note"><span>◌</span>${escapeHtml(move.scopeNote)}</div>
          <div class="move-meta">
            <div class="capacity-control">
              <span>CAPACITY NOW</span>
              <div>${[15, 30, 60].map((minutes) => `<button data-capacity="${minutes}" class="${data.currentCapacity === minutes ? "active" : ""}">${minutes}m</button>`).join("")}</div>
            </div>
            <div><span>PROOF TO CAPTURE</span><strong>${escapeHtml(move.evidence)}</strong></div>
          </div>
          <div class="move-actions">
            <button id="start-move" class="primary-button">Run this move <span>→</span></button>
            <button id="prepare-move" class="prepare-button"><span>✦</span> Prepare it for me</button>
            <button id="explain-move" class="secondary-button">Why this?</button>
          </div>
          <div id="explanation" class="explanation" hidden>
            <div><strong>Why this decision</strong><p>${escapeHtml(move.why)}</p></div>
            <div class="assumption-callout"><span>DECISION QUESTION</span><b>${escapeHtml(move.decisionQuestion || data.route.assumption)}</b></div>
            <div class="score-grid">
              <span>Progress <b>${move.progress}/10</b></span>
              <span>Information <b>${move.information}/10</b></span>
              <span>Options <b>${move.options}/10</b></span>
              <span>Reversible <b>${move.reversibility}/10</b></span>
              <span>Effort <b>${move.effort}/10</b></span>
              <span>Risk <b>${move.risk}/10</b></span>
            </div>
          </div>
        </section>

        <section id="routes" class="section-block route-lab">
          <div class="section-heading">
            <div><span>ROUTE LAB</span><h2>Three ways forward. One active test.</h2></div>
            <small>Optimized for ${preferenceLabel(data.input.preference)}</small>
          </div>
          <div class="route-cards">
            ${data.routeCandidates.map((candidate) => routeCard(candidate, data.selectedRouteId, data.retiredRouteIds)).join("")}
          </div>
        </section>

        <div class="dashboard-grid rich-grid">
          <section class="panel signals-panel">
            <div class="panel-heading"><span>Evidence stack</span><small>MEASURED, NOT MOTIVATIONAL</small></div>
            <div class="metric"><strong>${data.evidenceMoves}</strong><span>evidence moves</span></div>
            <div class="metric"><strong>${data.assumptionsResolved}</strong><span>assumptions resolved</span></div>
            <div class="metric"><strong>${liveRoutes}</strong><span>live routes</span></div>
            <div class="stack-visual" aria-hidden="true">${Array.from({ length: 6 }, (_, index) => `<i class="${index < Math.max(1, Math.min(6, data.evidenceLog.length + 1)) ? "filled" : ""}"></i>`).join("")}</div>
          </section>

          <section id="contract" class="panel contract-panel">
            <div class="panel-heading"><span>Outcome contract</span><small>HUMAN CONTROLLED</small></div>
            <dl>
              <div><dt>PROOF OF SUCCESS</dt><dd>${escapeHtml(data.input.evidence)}</dd></div>
              <div><dt>STARTING POINT</dt><dd>${escapeHtml(data.input.startingPoint)}</dd></div>
              <div><dt>TARGET</dt><dd>${formatDeadline(data.input.deadline)}</dd></div>
              <div><dt>CAPACITY</dt><dd>${data.input.hours} hours / week</dd></div>
              <div><dt>CONSTRAINTS</dt><dd>${escapeHtml(data.input.constraints)}</dd></div>
            </dl>
          </section>

          <section id="evidence" class="panel ledger-panel">
            <div class="panel-heading"><span>Evidence ledger</span><small>APPEND ONLY</small></div>
            ${evidenceEntries.length ? `<div class="ledger-list">${evidenceEntries.map(evidenceTemplate).join("")}</div>` : `<div class="empty-evidence"><span>○</span><div><b>No claims without evidence.</b><p>Your first real-world result will appear here.</p></div></div>`}
          </section>

          <section class="panel history-panel">
            <div class="panel-heading"><span>Decision trail</span><small>WHY THE ROUTE CHANGED</small></div>
            <div class="history-list">${historyEntries.map(historyTemplate).join("")}</div>
          </section>
        </div>
      </main>
    </div>

    ${checkinDialog()}
    ${moveKitDialog(data)}
    ${obstacleDialog()}`;
}

function routeCard(candidate, selectedId, retiredRouteIds) {
  const active = candidate.id === selectedId;
  const retired = retiredRouteIds.includes(candidate.id);
  return `<article class="route-card ${active ? "active" : ""} ${retired ? "retired" : ""}">
    <div class="route-card-top"><span>${retired ? "Retired by evidence" : escapeHtml(candidate.type)}</span><strong>${candidate.score}<small>/100</small></strong></div>
    <h3>${escapeHtml(candidate.label)}</h3>
    <p>${escapeHtml(candidate.description)}</p>
    <div class="route-assumption"><span>MUST BE TRUE</span>${escapeHtml(candidate.assumption)}</div>
    <div class="route-fit"><span>CONTEXT FIT</span>${escapeHtml(candidate.fitReasons?.join(" ") || "Fits your current decision context.")}</div>
    <small>Best for: ${escapeHtml(candidate.bestFor)}</small>
    <button data-route="${candidate.id}" ${active || retired ? "disabled" : ""}>${retired ? "Retired permanently" : active ? "Active route" : "Test this route"}</button>
  </article>`;
}

function checkinDialog() {
  return `<dialog id="checkin-dialog">
    <form method="dialog" id="checkin-form">
      <button class="dialog-close" type="button" data-close-dialog aria-label="Close">×</button>
      <div class="eyebrow"><span></span> Read reality</div>
      <h2>What did the move prove?</h2>
      <p>There is no bad result. Clear negative evidence can save more time than a completed task.</p>
      <div class="result-options">
        <label><input type="radio" name="result" value="worked" required><span><b>Route supported</b><small>The expected signal appeared</small></span></label>
        <label><input type="radio" name="result" value="partial"><span><b>Signal, not certainty</b><small>Something worked, but why is unclear</small></span></label>
        <label><input type="radio" name="result" value="failed"><span><b>Route disproved</b><small>Use the learning and switch paths</small></span></label>
        <label><input type="radio" name="result" value="changed"><span><b>Reality changed</b><small>Resize without creating backlog</small></span></label>
      </div>
      <label class="small-label" for="result-note">Record the smallest useful fact</label>
      <textarea id="result-note" name="note" required rows="3" placeholder="What happened, in observable terms?"></textarea>
      <button class="primary-button" type="submit">Adapt from this evidence <span>→</span></button>
    </form>
  </dialog>`;
}

function moveKitDialog(data) {
  const kit = prepareCurrentMove(data);
  return `<dialog id="kit-dialog" class="kit-dialog">
    <form method="dialog">
      <button class="dialog-close" type="button" data-close-dialog aria-label="Close">×</button>
      <div class="eyebrow"><span></span> Friction removed</div>
      <h2>${escapeHtml(kit.title)}</h2>
      <p>${escapeHtml(kit.intro)}</p>
      <div class="kit-section action-brief"><span>PERSONALIZED ACTION BRIEF</span><pre id="kit-brief">${escapeHtml(kit.actionBrief)}</pre><button type="button" id="copy-brief" class="copy-button">Copy full brief</button></div>
      <div class="kit-section"><span>${escapeHtml(kit.draftLabel)}</span><blockquote>${escapeHtml(kit.draft)}</blockquote></div>
      <div class="kit-section"><span>EXECUTION CHECKLIST</span><ol>${kit.checklist.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol></div>
      <div class="kit-section"><span>WHAT HAPPENS NEXT</span><ul>${kit.branches.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></div>
      <div class="kit-proof"><span>CAPTURE THIS</span><b>${escapeHtml(kit.successSignal)}</b></div>
      <button class="primary-button" type="button" data-close-dialog>Ready to run <span>→</span></button>
    </form>
  </dialog>`;
}

function obstacleDialog() {
  return `<dialog id="obstacle-dialog">
    <form method="dialog" id="obstacle-form">
      <button class="dialog-close" type="button" data-close-dialog aria-label="Close">×</button>
      <div class="eyebrow"><span></span> Recalculate, don’t restart</div>
      <h2>What changed?</h2>
      <p>The outcome stays under your control. Crêpes will absorb the new constraint into the next move.</p>
      <label class="small-label" for="obstacle-note">New constraint or obstacle</label>
      <textarea id="obstacle-note" name="obstacle" required rows="4" placeholder="I only have twenty minutes this week…"></textarea>
      <button class="primary-button" type="submit">Recalculate from today <span>→</span></button>
    </form>
  </dialog>`;
}

function evidenceTemplate(entry) {
  const labels = { worked: "SUPPORTED", partial: "SIGNAL", failed: "RETIRED", changed: "CHANGED" };
  return `<article class="ledger-entry">
    <div><span class="evidence-status ${entry.result}">${labels[entry.result]}</span><time>${formatDate(new Date(entry.at))}</time></div>
    <strong>${escapeHtml(entry.moveTitle)}</strong>
    <p>${escapeHtml(entry.note)}</p>
    <small>${escapeHtml(entry.routeName || "Previous route")}</small>
  </article>`;
}

function historyTemplate(entry) {
  return `<article><i></i><div><span>${formatDate(new Date(entry.at))}</span><b>${escapeHtml(entry.title)}</b><p>${escapeHtml(entry.detail)}</p></div></article>`;
}

function bindEvents() {
  document.querySelectorAll("[data-close-dialog]").forEach((button) => button.addEventListener("click", () => {
    button.closest("dialog")?.close();
  }));

  document.querySelectorAll("[data-example]").forEach((button) => button.addEventListener("click", () => {
    document.querySelector("#ambition").value = button.dataset.example;
    document.querySelector("#ambition").focus();
  }));

  document.querySelector("[data-next]")?.addEventListener("click", () => {
    const ambition = document.querySelector("#ambition");
    if (!ambition.reportValidity()) return;
    document.querySelector('[data-step="1"]').classList.remove("active");
    document.querySelector('[data-step="2"]').classList.add("active");
    document.querySelector("#evidence").focus();
  });

  document.querySelector("[data-back]")?.addEventListener("click", () => {
    document.querySelector('[data-step="2"]').classList.remove("active");
    document.querySelector('[data-step="1"]').classList.add("active");
  });

  document.querySelector("#goal-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    journey = createJourney(Object.fromEntries(new FormData(event.currentTarget)));
    saveJourney();
    render();
  });

  document.querySelector("#explain-move")?.addEventListener("click", (event) => {
    const explanation = document.querySelector("#explanation");
    explanation.hidden = !explanation.hidden;
    event.currentTarget.textContent = explanation.hidden ? "Why this?" : "Hide reasoning";
  });

  document.querySelectorAll("[data-capacity]").forEach((button) => button.addEventListener("click", () => {
    journey = resizeCurrentMove(journey, button.dataset.capacity);
    saveJourney();
    render();
  }));

  document.querySelectorAll("[data-route]").forEach((button) => button.addEventListener("click", () => {
    journey = selectRoute(journey, button.dataset.route);
    saveJourney();
    render();
    document.querySelector("#move")?.scrollIntoView({ behavior: "smooth" });
  }));

  const checkinDialogElement = document.querySelector("#checkin-dialog");
  document.querySelector("#start-move")?.addEventListener("click", () => checkinDialogElement.showModal());
  document.querySelector("#checkin-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const result = Object.fromEntries(new FormData(event.currentTarget));
    journey = recordResult(journey, result.result, result.note);
    saveJourney();
    checkinDialogElement.close();
    render();
  });

  const kitDialog = document.querySelector("#kit-dialog");
  document.querySelector("#prepare-move")?.addEventListener("click", () => kitDialog.showModal());
  document.querySelector("#copy-brief")?.addEventListener("click", async (event) => {
    await navigator.clipboard.writeText(prepareCurrentMove(journey).copyText);
    event.currentTarget.textContent = "Copied";
  });

  const obstacleDialogElement = document.querySelector("#obstacle-dialog");
  document.querySelector("#open-obstacle")?.addEventListener("click", () => obstacleDialogElement.showModal());
  document.querySelector("#obstacle-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const { obstacle } = Object.fromEntries(new FormData(event.currentTarget));
    journey = recordObstacle(journey, obstacle);
    saveJourney();
    obstacleDialogElement.close();
    render();
  });

  document.querySelector("#export")?.addEventListener("click", () => downloadJourney(journey));
  document.querySelector("#reset")?.addEventListener("click", () => {
    if (!window.confirm("Start a different goal? This removes the current local journey.")) return;
    [STORAGE_KEY, ...LEGACY_KEYS].forEach((key) => localStorage.removeItem(key));
    journey = null;
    render();
  });
}

function saveJourney() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(journey));
}

function loadJourney() {
  try {
    const current = localStorage.getItem(STORAGE_KEY);
    const legacy = LEGACY_KEYS.map((key) => localStorage.getItem(key)).find(Boolean);
    const stored = current || legacy;
    if (!stored) return null;
    const upgraded = upgradeJourney(JSON.parse(stored));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(upgraded));
    LEGACY_KEYS.forEach((key) => localStorage.removeItem(key));
    return upgraded;
  } catch {
    return null;
  }
}

function downloadJourney(data) {
  const blob = new Blob([exportJourneyMarkdown(data)], { type: "text/markdown" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "crepes-journey.md";
  link.click();
  URL.revokeObjectURL(url);
}

function phaseLabel(phase) {
  return ({ probe: "TEST", build: "BUILD", refine: "REFINE", alternate: "NEW ROUTE", recalibrate: "RE-ENTRY", reframe: "REFRAME", restart: "RESTART" })[phase] || "MOVE";
}

function preferenceLabel(preference) {
  return ({ confidence: "confidence", speed: "speed", upside: "upside" })[preference] || "confidence";
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[character]);
}

function formatDate(date) {
  return new Intl.DateTimeFormat("en", { day: "numeric", month: "short" }).format(date).toUpperCase();
}

function formatDeadline(value) {
  if (!value || value === "No fixed date") return "No fixed date";
  return new Intl.DateTimeFormat("en", { day: "numeric", month: "long", year: "numeric" }).format(new Date(`${value}T12:00:00`));
}

render();
