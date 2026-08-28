const ROUTE_LIBRARY = {
  business: [
    route({
      id: "demand",
      label: "Demand route",
      type: "Fastest evidence",
      description: "Start with real conversations before building infrastructure.",
      assumption: "A specific group cares enough about this problem to act.",
      bestFor: "Early ideas and new offers",
      probe: move("Test the problem with three likely customers", "Contact three people who might need this outcome. Ask what they do today, what it costs them, and whether solving it is urgent. Do not pitch yet.", "One repeated, concrete problem described in the person's own words.", 30, 8, 10, 9, 3, 1, 10),
      advance: move("Offer the smallest paid result", "Turn the strongest problem signal into a narrowly scoped paid pilot. Send it first to the person who showed the most urgency.", "A clear yes, no, objection, or payment—not praise or hypothetical interest.", 45, 10, 9, 8, 4, 2, 9),
      kit: {
        title: "Customer signal kit",
        intro: "Use this to test urgency without leading the person toward your answer.",
        checklist: ["Choose three people with the problem—not three supportive friends", "Ask about the last time the problem happened", "Record exact words, current workaround, and cost", "Do not explain your solution until the end"],
        draft: "Hi [name] — I’m researching how people currently handle [problem]. Could I ask you three questions about the last time it happened? No pitch; I’m trying to understand the reality before building anything.",
      },
    }),
    route({
      id: "network",
      label: "Leverage route",
      type: "Lowest friction",
      description: "Use trust, access, and assets the user already has.",
      assumption: "An existing relationship can shorten the path to a credible opportunity.",
      bestFor: "People with relevant contacts or reputation",
      probe: move("Map the five warmest paths to the outcome", "List five people, communities, clients, or assets that already have trust relevant to this outcome. Ask the strongest connection for perspective, not a favour.", "One warm introduction, specific referral, or credible shortcut.", 20, 7, 8, 10, 2, 1, 10),
      advance: move("Convert the warmest path into a concrete ask", "Make one precise, low-friction request that the contact can answer or forward in under two minutes.", "A forwarded introduction, meeting, referral, or explicit next condition.", 20, 9, 7, 9, 2, 2, 9),
      kit: {
        title: "Warm-path kit",
        intro: "Make it easy for someone to understand the destination and help without taking ownership of it.",
        checklist: ["Name the exact outcome", "Explain why this person is relevant", "Ask for perspective before access", "Give them a graceful way to decline"],
        draft: "Hi [name] — I’m working toward [observable outcome]. You know this space better than I do: what would you test first, and is there one person or example you think I should learn from? No pressure if nothing comes to mind.",
      },
    }),
    route({
      id: "proof",
      label: "Proof route",
      type: "Highest upside",
      description: "Create a small demonstration that makes the value visible.",
      assumption: "A concrete example will make the opportunity easier to evaluate.",
      bestFor: "Visual, technical, or transformation-based offers",
      probe: move("Create a before-and-after proof slice", "Choose one narrow example and produce the smallest artifact that demonstrates the promised change. Keep it useful even if nobody buys.", "A credible artifact another person can assess in under five minutes.", 60, 9, 7, 9, 6, 2, 8),
      advance: move("Put the proof in front of five exact-fit people", "Share the artifact with five people who experience the demonstrated problem. Ask which part is useful enough to act on and what still blocks trust.", "One request to use, buy, adapt, or discuss the demonstrated result.", 35, 10, 9, 8, 4, 2, 9),
      kit: {
        title: "Proof-slice brief",
        intro: "Build evidence small enough to finish, specific enough to judge, and relevant enough to share.",
        checklist: ["Use one real or representative example", "Show the starting state", "Change one high-value thing", "Explain the result in one sentence", "End with one question, not a sales page"],
        draft: "I made a small demonstration of how [starting state] could become [result]. I’m not asking you to buy it—could you tell me which part feels useful, unbelievable, or incomplete?",
      },
    }),
  ],
  career: [
    route({
      id: "signal",
      label: "Market-signal route",
      type: "Highest confidence",
      description: "Read current opportunities before investing in preparation.",
      assumption: "The market repeatedly asks for evidence the user can produce.",
      bestFor: "Career changes and competitive roles",
      probe: move("Inspect five real opportunities", "Collect five current examples of the role or opportunity. Mark the capabilities that appear repeatedly and the proof each one requests.", "A ranked list of the three most repeated requirements, linked to their sources.", 35, 6, 10, 8, 3, 1, 10),
      advance: move("Produce one piece of opportunity-shaped proof", "Create the smallest artifact that demonstrates the most repeated requirement. Ask one person in the field to assess it against a real opportunity.", "Specific feedback from a practitioner or a positive response from a real application.", 60, 9, 8, 8, 5, 1, 9),
      kit: { title: "Opportunity audit", intro: "Compare evidence, not job-title language.", checklist: ["Save five current opportunities", "Highlight repeated capabilities", "Separate required from preferred", "Note the proof requested", "Rank gaps by frequency and difficulty"], draft: "Across five opportunities, the recurring requirement is [capability]. The smallest credible proof would be [artifact]. I will test it against [real opportunity/person]." },
    }),
    route({
      id: "access",
      label: "Access route",
      type: "Fastest feedback",
      description: "Learn the hidden entry conditions from people already inside.",
      assumption: "Practitioners can reveal shortcuts and false prerequisites.",
      bestFor: "Opaque industries and senior transitions",
      probe: move("Ask three insiders how entry actually happens", "Find three practitioners one step beyond your current position. Ask what evidence changed someone's mind when they entered the field.", "One repeated entry pattern or unnecessary prerequisite identified.", 30, 7, 10, 10, 3, 2, 10),
      advance: move("Request one opportunity-shaped introduction", "Use the repeated entry pattern to make one precise ask for an introduction, critique, shadowing opportunity, or small project.", "A real introduction, review, trial, or clear condition for one.", 25, 10, 8, 9, 3, 2, 9),
      kit: { title: "Insider conversation kit", intro: "Ask for reality, not generic career advice.", checklist: ["Choose people one step ahead, not celebrities", "Reference something specific about their path", "Ask about observed hiring decisions", "Keep the request under twenty minutes"], draft: "Hi [name] — I’m moving toward [role/outcome]. You’ve seen this transition from the inside. What evidence makes you take a newcomer seriously, and what do people commonly over-prepare?" },
    }),
    route({
      id: "bridge",
      label: "Bridge route",
      type: "Safest transition",
      description: "Create a smaller adjacent win instead of making one large leap.",
      assumption: "An adjacent project can transfer credibility toward the destination.",
      bestFor: "Risk-sensitive changes with transferable skills",
      probe: move("Find the nearest credible bridge", "List current skills and assets, then identify three small projects where one existing strength overlaps the target field.", "One bridge project that can be completed without quitting or major spending.", 30, 7, 8, 10, 3, 1, 10),
      advance: move("Complete the smallest bridge artifact", "Deliver one bounded result using an existing strength in the target context. Document the outcome and what it proves.", "A finished artifact plus feedback from someone in the target field.", 75, 9, 8, 9, 6, 1, 9),
      kit: { title: "Bridge-project brief", intro: "Transfer existing credibility into the new context.", checklist: ["Name one proven strength", "Choose one target-field problem", "Limit scope to one deliverable", "Define who can judge it", "Capture the result as evidence"], draft: "I can already [proven strength]. I will apply it to [target problem] by producing [bounded artifact] for [reviewer] within [timebox]." },
    }),
  ],
  learning: [
    route({
      id: "performance",
      label: "Performance route",
      type: "Fastest diagnosis",
      description: "Attempt the real task first and expose the actual gap.",
      assumption: "A small performance test can reveal the highest-value skill gap.",
      bestFor: "Practical and creative skills",
      probe: move("Attempt the smallest real performance", "Spend one short session attempting a real task connected to the ambition. Record exactly where progress stops.", "A concrete artifact plus the first observable point of failure.", 30, 7, 10, 8, 3, 1, 10),
      advance: move("Practice only the exposed gap", "Choose one exercise that isolates the first point of failure. Repeat it until the same attempt becomes measurably easier or more accurate.", "A before-and-after artifact showing the specific improvement.", 40, 9, 8, 7, 4, 1, 9),
      kit: { title: "Deliberate-practice card", intro: "Practice the failure point, not the whole subject.", checklist: ["Attempt a real task", "Stop at the first repeatable failure", "Define one observable quality", "Run three focused repetitions", "Compare the first and last attempt"], draft: "My real task is [task]. I first fail at [specific point]. For three repetitions I will isolate [micro-skill] and measure [quality]." },
    }),
    route({
      id: "model",
      label: "Expert-model route",
      type: "Highest clarity",
      description: "Start from an excellent worked example and reverse-engineer it.",
      assumption: "A strong reference makes hidden standards and sequence visible.",
      bestFor: "Skills with observable expert output",
      probe: move("Reverse-engineer one excellent example", "Choose one expert-quality result. Break it into decisions, patterns, and prerequisite skills you can observe without guessing.", "A short map of the three decisions that most separate it from your current work.", 35, 6, 9, 8, 3, 1, 10),
      advance: move("Reproduce one expert decision", "Copy only one high-impact decision from the reference in a fresh attempt, then compare the result side by side.", "A visible before-and-after difference attributable to one decision.", 45, 8, 8, 7, 4, 1, 9),
      kit: { title: "Expert-model worksheet", intro: "Study decisions, not surface polish.", checklist: ["Select one clearly excellent example", "Name its intended result", "Identify three consequential decisions", "Choose one decision you can reproduce", "Compare the result side by side"], draft: "This example succeeds because it [observable decision]. I will reproduce only that decision in [small attempt] and compare [specific quality]." },
    }),
    route({
      id: "feedback",
      label: "Feedback route",
      type: "Lowest wasted effort",
      description: "Use a qualified observer to prevent practicing the wrong thing.",
      assumption: "Targeted external feedback can identify a blind spot faster than solo study.",
      bestFor: "Skills where quality is hard to judge alone",
      probe: move("Get one diagnostic critique", "Share one representative attempt with a qualified peer, teacher, or practitioner. Ask for the single correction that would most improve the next attempt.", "One specific correction tied to an observable part of the work.", 25, 7, 10, 8, 2, 2, 10),
      advance: move("Apply the correction immediately", "Redo only the relevant portion while the feedback is fresh. Return both versions to the reviewer with one focused question.", "The reviewer confirms improvement or identifies a narrower correction.", 35, 9, 8, 7, 3, 1, 9),
      kit: { title: "Diagnostic feedback request", intro: "Make the feedback narrow enough to use immediately.", checklist: ["Share a representative attempt", "Name the intended standard", "Ask for one consequential correction", "Request an observable example", "Apply it within twenty-four hours"], draft: "I’m aiming for [standard] with this [attempt]. What is the single change that would most improve my next version, and where exactly do you see it?" },
    }),
  ],
  personal: [
    route({
      id: "feasibility",
      label: "Feasibility route",
      type: "Safest start",
      description: "Test a reversible version inside real-life constraints.",
      assumption: "The outcome can fit the user's actual context without depending on ideal conditions.",
      bestFor: "New routines and complex life goals",
      probe: move("Run a reversible version", "Create a one-session version of the ambition that costs little and can be reversed. Observe friction instead of trying to be perfect.", "A completed trial and one specific constraint discovered from reality.", 25, 7, 10, 9, 3, 1, 10),
      advance: move("Repeat the part that created movement", "Keep the element that worked, remove one source of friction, and run a slightly larger version under the same constraints.", "A second successful attempt with less friction or a stronger result.", 35, 9, 7, 7, 4, 1, 9),
      kit: { title: "Reversible trial card", intro: "Learn from one real attempt before designing a complete system.", checklist: ["Keep the setup under ten minutes", "Limit the trial to one session", "Make it easy to stop or reverse", "Observe where friction appears", "Change only one thing next time"], draft: "For one session, I will test [small version] for [timebox]. I will observe [friction/result] and stop without judgment when the timebox ends." },
    }),
    route({
      id: "environment",
      label: "Environment route",
      type: "Lowest willpower",
      description: "Change the surroundings that make the desired action difficult.",
      assumption: "One recurring environmental trigger has more influence than motivation.",
      bestFor: "Repeated behaviors and consistency goals",
      probe: move("Find the strongest friction point", "Walk through the last failed or difficult attempt minute by minute. Identify the first point where the environment made the unwanted action easier.", "One concrete trigger, obstacle, or missing cue that can be changed today.", 20, 6, 9, 9, 2, 1, 10),
      advance: move("Redesign one cue before the next attempt", "Remove one friction point or install one visible cue, then run the same situation again without adding motivation tactics.", "The desired action starts faster or requires fewer decisions.", 20, 8, 8, 8, 2, 1, 10),
      kit: { title: "Environment reset", intro: "Make the desired move easier before asking for more discipline.", checklist: ["Replay the last difficult attempt", "Find the first friction point", "Remove one decision", "Place one visible cue", "Test in the same context"], draft: "The first friction appears when [moment]. Before the next attempt I will change [environment cue] so the easiest visible action becomes [desired move]." },
    }),
    route({
      id: "support",
      label: "Support route",
      type: "Highest resilience",
      description: "Add the right person or structure where solo progress repeatedly stalls.",
      assumption: "A small form of external support can remove a persistent bottleneck.",
      bestFor: "Goals involving coordination, fear, or missing expertise",
      probe: move("Identify the smallest useful support", "Name where progress repeatedly stalls and choose the lightest support that directly addresses it: information, feedback, company, access, or accountability.", "One willing person or service matched to the exact bottleneck.", 20, 7, 8, 10, 2, 2, 10),
      advance: move("Run one supported attempt", "Schedule one attempt with the support in place. Give the other person a clear role and an easy definition of done.", "The attempt happens or produces a specific new condition for success.", 30, 9, 7, 8, 3, 2, 9),
      kit: { title: "Support request", intro: "Ask for one defined role, not general accountability.", checklist: ["Name the exact stall point", "Choose one support type", "Keep the commitment bounded", "Define what the helper should do", "Set an end point"], draft: "I’m trying to [outcome], and I repeatedly stall at [specific point]. Would you be willing to [defined support] once for [timebox]? You do not need to manage the whole goal." },
    }),
  ],
};

const CATEGORY_TERMS = {
  business: ["business", "customer", "client", "revenue", "sell", "launch", "startup", "freelance", "service", "product"],
  career: ["career", "job", "role", "hire", "interview", "promotion", "portfolio", "profession", "work"],
  learning: ["learn", "study", "course", "exam", "skill", "speak", "write", "practice", "master", "degree"],
};

const PREFERENCE_WEIGHTS = {
  confidence: { progress: 1, information: 1.35, options: 0.8, reversible: 0.8, effort: 0.9, risk: 1.4, time: 0.7 },
  speed: { progress: 1.35, information: 0.75, options: 0.6, reversible: 0.5, effort: 1.15, risk: 0.8, time: 1.5 },
  upside: { progress: 1.25, information: 0.8, options: 1.3, reversible: 0.5, effort: 0.7, risk: 0.65, time: 0.5 },
};

export function classifyGoal(text = "") {
  const normalized = text.toLowerCase();
  const scores = Object.entries(CATEGORY_TERMS).map(([category, terms]) => [category, terms.reduce((score, term) => score + (normalized.includes(term) ? 1 : 0), 0)]);
  scores.sort((a, b) => b[1] - a[1]);
  return scores[0][1] > 0 ? scores[0][0] : "personal";
}

export function scoreMove(candidate, preference = "confidence") {
  const weights = PREFERENCE_WEIGHTS[preference] || PREFERENCE_WEIGHTS.confidence;
  const upside = candidate.progress * weights.progress + candidate.information * weights.information + candidate.options * weights.options + (candidate.reversibility ?? 5) * weights.reversible;
  const cost = candidate.effort * weights.effort + candidate.risk * weights.risk + Math.max(1, candidate.minutes / 15) * weights.time;
  return clamp(Math.round(40 + upside * 1.65 - cost * 1.2), 35, 98);
}

export function createJourney(input, now = new Date()) {
  const category = classifyGoal(input.ambition);
  const preference = input.preference || "confidence";
  const candidates = buildCandidates(category, preference);
  const selected = [...candidates].sort((a, b) => b.score - a.score)[0];

  return {
    version: 2,
    id: globalThis.crypto?.randomUUID?.() || `journey-${now.getTime()}`,
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
    input: {
      ambition: input.ambition.trim(),
      evidence: input.evidence.trim(),
      deadline: input.deadline || "No fixed date",
      hours: Number(input.hours) || 3,
      constraints: input.constraints?.trim() || "None recorded yet",
      preference,
    },
    category,
    routeCandidates: candidates,
    selectedRouteId: selected.id,
    route: routeState(selected, "testing"),
    currentMove: enrichMove(selected.probe, "probe", selected, preference),
    routeHistory: [historyEvent("Route selected", `${selected.label} ranked highest for ${preference}.`, now)],
    evidenceLog: [],
    completedMoves: 0,
    uncertaintyRemoved: 0,
    progress: 3,
    decisionNumber: 1,
    currentCapacity: selected.probe.minutes,
  };
}

export function upgradeJourney(stored, now = new Date()) {
  if (!stored) return null;
  if (stored.version === 2 && stored.routeCandidates?.length) return stored;
  const upgraded = createJourney({ ...stored.input, preference: stored.input?.preference || "confidence" }, now);
  upgraded.id = stored.id || upgraded.id;
  upgraded.createdAt = stored.createdAt || upgraded.createdAt;
  upgraded.evidenceLog = stored.evidenceLog || [];
  upgraded.completedMoves = stored.completedMoves || 0;
  upgraded.uncertaintyRemoved = stored.uncertaintyRemoved || 0;
  upgraded.progress = stored.progress || 3;
  upgraded.routeHistory.unshift(historyEvent("Journey upgraded", "Existing evidence was preserved in the multi-route engine.", now));
  return upgraded;
}

export function selectRoute(journey, routeId, now = new Date()) {
  const updated = structuredClone(journey);
  const selected = updated.routeCandidates.find((candidate) => candidate.id === routeId);
  if (!selected || selected.id === updated.selectedRouteId) return updated;
  updated.selectedRouteId = selected.id;
  updated.route = routeState(selected, "user selected");
  updated.currentMove = enrichMove(selected.probe, "probe", selected, updated.input.preference);
  updated.currentCapacity = selected.probe.minutes;
  updated.decisionNumber += 1;
  updated.updatedAt = now.toISOString();
  updated.routeHistory.unshift(historyEvent("Route changed", `${selected.label} selected to test: ${selected.assumption}`, now));
  return updated;
}

export function resizeCurrentMove(journey, minutes, now = new Date()) {
  const updated = structuredClone(journey);
  const move = updated.currentMove;
  const requested = Number(minutes);
  const ratio = requested / move.minutes;
  move.minutes = requested;
  move.effort = clamp(Math.round(move.effort * Math.min(1, ratio)), 1, 10);
  move.scopeNote = requested <= 15
    ? "Minimum viable move: do one example or contact one person. Preserve contact with reality."
    : requested <= 30
      ? "Focused move: complete the core action and capture one result."
      : "Full move: complete the action, document the evidence, and prepare the follow-up.";
  move.score = scoreMove(move, updated.input.preference);
  updated.currentCapacity = requested;
  updated.updatedAt = now.toISOString();
  return updated;
}

export function recordObstacle(journey, obstacle, now = new Date()) {
  const updated = structuredClone(journey);
  const note = obstacle.trim();
  updated.input.constraints = updated.input.constraints === "None recorded yet" ? note : `${updated.input.constraints}; ${note}`;
  updated.currentMove.minutes = Math.min(20, updated.currentMove.minutes);
  updated.currentMove.effort = Math.max(1, updated.currentMove.effort - 1);
  updated.currentMove.scopeNote = `Constraint absorbed: ${note}. Complete only the smallest real-world version.`;
  updated.currentMove.why = "The destination is unchanged, but the move has been reduced to respect the new constraint without creating backlog.";
  updated.currentMove.score = scoreMove(updated.currentMove, updated.input.preference);
  updated.currentCapacity = updated.currentMove.minutes;
  updated.route.status = "recalibrated";
  updated.decisionNumber += 1;
  updated.updatedAt = now.toISOString();
  updated.routeHistory.unshift(historyEvent("Constraint absorbed", note, now));
  return updated;
}

export function recordResult(journey, result, note, now = new Date()) {
  const updated = structuredClone(journey);
  const selected = updated.routeCandidates.find((candidate) => candidate.id === updated.selectedRouteId);
  const entry = {
    id: globalThis.crypto?.randomUUID?.() || `evidence-${now.getTime()}`,
    at: now.toISOString(),
    decisionNumber: updated.decisionNumber,
    routeId: selected.id,
    routeName: selected.label,
    moveTitle: updated.currentMove.title,
    successSignal: updated.currentMove.evidence,
    result,
    note: note.trim(),
  };
  updated.evidenceLog.unshift(entry);
  updated.updatedAt = now.toISOString();
  updated.decisionNumber += 1;
  updated.completedMoves += result === "worked" || result === "partial" ? 1 : 0;

  if (result === "worked") {
    updated.uncertaintyRemoved += 1;
    updated.progress = Math.min(94, updated.progress + 16);
    updated.route.status = "supported";
    updated.currentMove = enrichMove(selected.advance, "build", selected, updated.input.preference);
    updated.routeHistory.unshift(historyEvent("Route supported", `${selected.label} produced the expected signal.`, now));
  } else if (result === "partial") {
    updated.uncertaintyRemoved += 1;
    updated.progress = Math.min(86, updated.progress + 9);
    updated.route.status = "refining";
    const refined = structuredClone(selected.probe);
    refined.title = `Narrow the signal: ${refined.title.toLowerCase()}`;
    refined.instruction = `Keep what produced a signal and change only one variable. ${refined.instruction}`;
    refined.minutes = Math.max(15, refined.minutes - 10);
    updated.currentMove = enrichMove(refined, "refine", selected, updated.input.preference);
    updated.routeHistory.unshift(historyEvent("Signal narrowed", "Partial evidence preserved; the next move changes one variable.", now));
  } else if (result === "failed") {
    updated.uncertaintyRemoved += 2;
    updated.progress = Math.min(78, updated.progress + 6);
    const alternate = updated.routeCandidates.filter((candidate) => candidate.id !== selected.id).sort((a, b) => b.score - a.score)[0];
    updated.selectedRouteId = alternate.id;
    updated.route = routeState(alternate, "redirecting");
    updated.currentMove = enrichMove(alternate.probe, "alternate", alternate, updated.input.preference);
    updated.currentMove.why = `The ${selected.label.toLowerCase()} was retired using real evidence. This is the strongest independent route still available.`;
    updated.routeHistory.unshift(historyEvent("Route retired", `${selected.label} was disproved; ${alternate.label} is now active.`, now));
  } else {
    updated.progress = Math.max(3, updated.progress - 1);
    updated.route.status = "recalibrating";
    updated.currentMove = enrichMove(selected.probe, "recalibrate", selected, updated.input.preference);
    updated.currentMove.minutes = Math.min(15, updated.currentMove.minutes);
    updated.currentMove.scopeNote = "Restart version: preserve the route with the smallest meaningful contact with reality.";
    updated.currentMove.why = "Circumstances changed. The next move has been resized instead of becoming overdue work.";
    updated.routeHistory.unshift(historyEvent("Reality changed", "The route remains available; the move was reduced for re-entry.", now));
  }

  updated.currentCapacity = updated.currentMove.minutes;
  return updated;
}

export function prepareCurrentMove(journey) {
  const selected = journey.routeCandidates.find((candidate) => candidate.id === journey.selectedRouteId);
  return {
    ...structuredClone(selected.kit),
    moveTitle: journey.currentMove.title,
    successSignal: journey.currentMove.evidence,
    scopeNote: journey.currentMove.scopeNote || "Complete the core action, then capture exactly what happened.",
  };
}

export function exportJourneyMarkdown(journey) {
  const lines = [
    `# Crêpes journey`, "",
    `## Outcome`, journey.input.ambition, "",
    `**Proof of success:** ${journey.input.evidence}`,
    `**Constraints:** ${journey.input.constraints}`,
    `**Active route:** ${journey.route.name}`,
    `**Current move:** ${journey.currentMove.title}`, "",
    `## Evidence ledger`,
  ];
  if (!journey.evidenceLog.length) lines.push("No evidence recorded yet.");
  journey.evidenceLog.forEach((entry) => lines.push(`- ${entry.at.slice(0, 10)} — **${entry.result}** — ${entry.moveTitle}: ${entry.note}`));
  lines.push("", "## Decision history");
  journey.routeHistory.forEach((entry) => lines.push(`- ${entry.at.slice(0, 10)} — **${entry.title}** — ${entry.detail}`));
  return lines.join("\n");
}

function buildCandidates(category, preference) {
  return ROUTE_LIBRARY[category].map((candidate) => ({ ...structuredClone(candidate), score: scoreMove(candidate.probe, preference) }));
}

function enrichMove(source, phase, candidate, preference) {
  const result = structuredClone(source);
  return {
    ...result,
    phase,
    route: candidate.label,
    routeId: candidate.id,
    score: scoreMove(result, preference),
    why: phase === "build"
      ? "The route produced evidence. This move turns that signal into tangible progress without skipping validation."
      : "This move balances direct progress with information gained, while preserving options if the assumption is wrong.",
    scopeNote: "Complete the core action, then capture exactly what reality returns.",
  };
}

function routeState(candidate, status) {
  return { id: candidate.id, name: candidate.label, assumption: candidate.assumption, description: candidate.description, status };
}

function historyEvent(title, detail, now) {
  return { id: globalThis.crypto?.randomUUID?.() || `${now.getTime()}-${title}`, at: now.toISOString(), title, detail };
}

function route(config) {
  return config;
}

function move(title, instruction, evidence, minutes, progress, information, options, effort, risk, reversibility) {
  return { title, instruction, evidence, minutes, progress, information, options, effort, risk, reversibility };
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
