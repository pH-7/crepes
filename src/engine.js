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
  highStakes: [
    route({
      id: "qualified",
      label: "Qualified-human route",
      type: "Safest decision boundary",
      description: "Move the consequential judgment to a properly qualified person while keeping the user prepared and in control.",
      assumption: "A qualified professional can verify the decision and its risks better than a general-purpose planning tool.",
      bestFor: "Medical, legal, financial, and crisis-sensitive decisions",
      probe: move("Identify the right qualified decision partner", "Write the exact decision that needs professional judgment, the relevant jurisdiction or care context, and the credentials required. Verify one legitimate professional or official service before acting on the underlying decision.", "One verified qualified professional, official service, or urgent-care route appropriate to the decision.", 20, 8, 10, 10, 2, 1, 10),
      advance: move("Prepare a bounded professional consultation", "Organize the facts, existing records, constraints, and three questions that would materially change the decision. Do not infer a diagnosis, legal conclusion, or financial recommendation.", "A scheduled or completed consultation with the relevant questions answered by a qualified source.", 30, 9, 9, 9, 3, 1, 10),
      kit: {
        title: "Qualified-decision handoff",
        intro: "Prepare the decision without pretending the tool can make it safely.",
        checklist: ["Name the exact decision", "Identify the required professional qualification", "Use an official or independently verifiable route", "Collect relevant records without interpreting them", "Write three questions that could change the next step"],
        draft: "I need qualified guidance about [specific decision]. My desired outcome is [outcome]. The facts and records I can provide are [facts]. What options are appropriate, what risks matter most, and what would change your recommendation?",
      },
    }),
    route({
      id: "records",
      label: "Evidence-organization route",
      type: "Best preparation",
      description: "Turn scattered records and observations into a factual package a qualified person can assess.",
      assumption: "Better-organized facts will improve the quality and speed of qualified advice.",
      bestFor: "Complex histories, documents, results, and multi-step cases",
      probe: move("Build a facts-only decision timeline", "List dated events, documents, observations, and prior advice. Separate direct facts from assumptions and questions; do not interpret clinical, legal, or financial meaning.", "A concise timeline with sources attached and assumptions visibly separated.", 30, 6, 10, 10, 3, 1, 10),
      advance: move("Have the evidence package reviewed", "Give the facts-only package to the qualified professional and ask what is missing, irrelevant, or decision-changing.", "The professional confirms the useful evidence and identifies the next legitimate decision step.", 30, 9, 9, 9, 3, 1, 9),
      kit: {
        title: "Facts-only evidence pack",
        intro: "Make professional review easier without crossing into interpretation.",
        checklist: ["Use dates and original sources", "Separate facts, assumptions, and questions", "Exclude unrelated sensitive information", "Preserve source wording", "Ask the professional what is missing"],
        draft: "Decision to review: [specific decision]\nKnown facts and dates: [facts]\nOriginal records: [records]\nAssumptions I have not verified: [assumptions]\nQuestions for qualified review: [questions]",
      },
    }),
    route({
      id: "questions",
      label: "Decision-question route",
      type: "Fastest clarity",
      description: "Clarify the options, risks, and decision criteria before any consequential action.",
      assumption: "The user can avoid a premature decision by asking a qualified source better questions.",
      bestFor: "Unclear options and decisions with meaningful downside",
      probe: move("Write the five questions that govern the decision", "Ask what the real options are, the main risks, the reversible step, the evidence still missing, and what would change the professional's recommendation.", "Five decision questions ready for a qualified or official source.", 20, 7, 10, 10, 2, 1, 10),
      advance: move("Verify each answer with the responsible source", "Record the source, qualification, date, uncertainty, and follow-up condition for each answer. Keep general information separate from advice specific to the user's case.", "Decision-relevant answers with source and qualification recorded.", 30, 8, 10, 9, 3, 1, 9),
      kit: {
        title: "High-stakes question set",
        intro: "Use questions to expose uncertainty before commitment.",
        checklist: ["What are the legitimate options?", "What are the most material risks?", "What can be done reversibly first?", "What evidence is still missing?", "What would change the recommendation?"],
        draft: "Before I act on [specific decision], could you clarify the legitimate options, material risks, reversible first step, missing evidence, and what would change your recommendation for my case?",
      },
    }),
  ],
};

const CATEGORY_TERMS = {
  business: ["business", "customer", "client", "revenue", "sell", "launch", "startup", "freelance", "service", "product"],
  career: ["career", "job", "role", "hire", "interview", "promotion", "portfolio", "profession", "work"],
  learning: ["learn", "study", "course", "exam", "skill", "speak", "write", "practice", "master", "degree"],
};

const ROUTE_CONTEXT_TERMS = {
  business: {
    demand: ["idea", "new", "starting", "no clients", "no customers", "not sure", "validate"],
    network: ["audience", "community", "network", "contacts", "former client", "newsletter", "followers", "referral"],
    proof: ["prototype", "portfolio", "case study", "demo", "built", "sample", "before and after"],
  },
  career: {
    signal: ["not sure", "exploring", "job boards", "requirements", "applications"],
    access: ["network", "mentor", "contacts", "colleagues", "community", "referral"],
    bridge: ["current role", "transferable", "side project", "adjacent", "experience", "portfolio"],
  },
  learning: {
    performance: ["beginner", "tried", "practice", "attempt", "stuck", "can already"],
    model: ["course", "book", "examples", "tutorial", "curriculum", "reference"],
    feedback: ["teacher", "mentor", "tutor", "coach", "peer", "class"],
  },
  personal: {
    feasibility: ["new", "starting", "never", "unsure", "try", "complex"],
    environment: ["habit", "routine", "distracted", "time", "home", "schedule", "friction"],
    support: ["alone", "help", "partner", "coach", "accountability", "expert", "family"],
  },
  highStakes: {
    qualified: ["doctor", "lawyer", "adviser", "professional", "appointment", "consultation"],
    records: ["records", "documents", "results", "history", "statements", "timeline"],
    questions: ["questions", "options", "unclear", "confused", "second opinion"],
  },
};

const HIGH_STAKES_PATTERNS = [
  { domain: "medical", patterns: [/\bdiagnos(?:e|is|ed|ing)\b/i, /\bmedical treatment\b/i, /\bmedication (?:change|dose|choice)\b/i, /\bsurgery\b/i, /\bcancer treatment\b/i] },
  { domain: "legal", patterns: [/\blawsuit\b/i, /\blegal advice\b/i, /\bcourt case\b/i, /\bcriminal charge\b/i, /\bimmigration appeal\b/i] },
  { domain: "financial", patterns: [/\binvest (?:my|our) (?:savings|retirement|money)\b/i, /\bbankruptcy\b/i, /\btax advice\b/i, /\bmortgage decision\b/i, /\bdebt settlement\b/i] },
  { domain: "mental health", patterns: [/\bsuicid(?:e|al)\b/i, /\bself[- ]harm\b/i, /\bmental health crisis\b/i, /\bimmediate danger\b/i] },
];

const PREFERENCE_WEIGHTS = {
  confidence: { progress: 1, information: 1.35, options: 0.8, reversible: 0.8, effort: 0.9, risk: 1.4, time: 0.7 },
  speed: { progress: 1.35, information: 0.75, options: 0.6, reversible: 0.5, effort: 1.15, risk: 0.8, time: 1.5 },
  upside: { progress: 1.25, information: 0.8, options: 1.3, reversible: 0.5, effort: 0.7, risk: 0.65, time: 0.5 },
};

export function classifyGoal(text = "") {
  const normalized = text.toLowerCase();
  const leadingIntent = normalized.trim().replace(/^i (?:want|need|would like) to\s+/, "");
  if (/^(?:learn|study|practice|master)\b/.test(leadingIntent)) return "learning";
  if (/^(?:get hired|find a job|change career|change careers|earn a promotion)\b/.test(leadingIntent)) return "career";
  if (/^(?:launch|sell|start a business|find .*clients?|get .*customers?)\b/.test(leadingIntent)) return "business";
  const scores = Object.entries(CATEGORY_TERMS).map(([category, terms]) => [category, terms.reduce((score, term) => score + (normalized.includes(term) ? 1 : 0), 0)]);
  scores.sort((a, b) => b[1] - a[1]);
  return scores[0][1] > 0 ? scores[0][0] : "personal";
}

export function detectHighStakes(text = "") {
  const match = HIGH_STAKES_PATTERNS.find((entry) => entry.patterns.some((pattern) => pattern.test(text)));
  if (!match) return null;
  const boundaries = {
    medical: "Crêpes can organize observations and prepare questions, but it cannot diagnose, prescribe, or recommend treatment.",
    legal: "Crêpes can organize facts and prepare questions, but it cannot provide legal advice or determine legal rights.",
    financial: "Crêpes can organize options and prepare questions, but it cannot recommend consequential financial action.",
    "mental health": "Crêpes can prepare a request for qualified support, but it is not crisis care. If anyone is in immediate danger, contact local emergency services now.",
  };
  return { domain: match.domain, boundary: boundaries[match.domain] };
}

export function scoreMove(candidate, preference = "confidence", context = {}) {
  const weights = PREFERENCE_WEIGHTS[preference] || PREFERENCE_WEIGHTS.confidence;
  const upside = candidate.progress * weights.progress + candidate.information * weights.information + candidate.options * weights.options + (candidate.reversibility ?? 5) * weights.reversible;
  const cost = candidate.effort * weights.effort + candidate.risk * weights.risk + Math.max(1, candidate.minutes / 15) * weights.time;
  const base = Math.round(34 + upside * 1.5 - cost * 1.2);
  const routeId = candidate.routeId || candidate.id;
  const sessionMinutes = context.recommendedSessionMinutes;
  const capacityFit = sessionMinutes
    ? candidate.minutes <= sessionMinutes
      ? 4
      : -Math.min(10, Math.ceil((candidate.minutes - sessionMinutes) / 15) * 2)
    : 0;
  const urgencyFit = context.urgency === "urgent"
    ? clamp(Math.round((45 - candidate.minutes) / 15), -4, 3)
    : context.urgency === "near"
      ? clamp(Math.round((60 - candidate.minutes) / 30), -2, 2)
      : 0;
  const startingPointFit = context.routeBoosts?.[routeId] || 0;
  const constraintCost = context.constraintCount
    ? -Math.min(4, Math.ceil(candidate.risk * Math.min(context.constraintCount, 3) * 0.2))
    : 0;
  return clamp(base + capacityFit + urgencyFit + startingPointFit + constraintCost, 35, 98);
}

export function createJourney(input, now = new Date()) {
  const normalizedInput = normalizeInput(input);
  const category = detectHighStakes(normalizedInput.ambition) ? "highStakes" : classifyGoal(normalizedInput.ambition);
  const preference = normalizedInput.preference;
  const decisionContext = diagnoseDecisionContext(normalizedInput, category, now);
  const candidates = buildCandidates(category, preference, decisionContext);
  const selected = [...candidates].sort((a, b) => b.score - a.score)[0];
  const currentMove = setMoveDuration(
    enrichMove(selected.probe, "probe", selected, preference, decisionContext, normalizedInput),
    initialMoveMinutes(selected.probe.minutes, decisionContext.recommendedSessionMinutes),
    preference,
    decisionContext,
  );

  return {
    version: 3,
    id: globalThis.crypto?.randomUUID?.() || `journey-${now.getTime()}`,
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
    input: normalizedInput,
    category,
    decisionContext,
    routeCandidates: candidates,
    selectedRouteId: selected.id,
    route: routeState(selected, "testing"),
    currentMove,
    routeHistory: [historyEvent("Route selected", `${selected.label} ranked highest. ${selected.fitReasons.join(" ")}`, now)],
    evidenceLog: [],
    evidenceMoves: 0,
    completedMoves: 0,
    assumptionsResolved: 0,
    uncertaintyRemoved: 0,
    retiredRouteIds: [],
    decisionNumber: 1,
    currentCapacity: currentMove.minutes,
  };
}

export function upgradeJourney(stored, now = new Date()) {
  if (!stored) return null;
  if (stored.version === 3 && stored.routeCandidates?.length) {
    return {
      ...stored,
      evidenceMoves: stored.evidenceMoves ?? stored.evidenceLog?.filter((entry) => entry.result !== "changed").length ?? 0,
      assumptionsResolved: stored.assumptionsResolved ?? stored.uncertaintyRemoved ?? 0,
      retiredRouteIds: stored.retiredRouteIds || [],
    };
  }
  const upgraded = createJourney({ ...stored.input, startingPoint: stored.input?.startingPoint || "Not provided yet" }, now);
  upgraded.id = stored.id || upgraded.id;
  upgraded.createdAt = stored.createdAt || upgraded.createdAt;
  upgraded.evidenceLog = stored.evidenceLog || [];
  upgraded.evidenceMoves = upgraded.evidenceLog.filter((entry) => entry.result !== "changed").length;
  upgraded.completedMoves = stored.completedMoves || upgraded.evidenceMoves;
  upgraded.uncertaintyRemoved = stored.uncertaintyRemoved || 0;
  upgraded.assumptionsResolved = stored.assumptionsResolved ?? stored.uncertaintyRemoved ?? 0;
  upgraded.retiredRouteIds = [...new Set(upgraded.evidenceLog.filter((entry) => entry.result === "failed").map((entry) => entry.routeId).filter(Boolean))];
  if (upgraded.retiredRouteIds.includes(upgraded.selectedRouteId)) {
    const liveRoute = upgraded.routeCandidates
      .filter((candidate) => !upgraded.retiredRouteIds.includes(candidate.id))
      .sort((a, b) => b.score - a.score)[0];
    if (liveRoute) {
      upgraded.selectedRouteId = liveRoute.id;
      upgraded.route = routeState(liveRoute, "redirecting after upgrade");
      upgraded.currentMove = setMoveDuration(
        enrichMove(liveRoute.probe, "alternate", liveRoute, upgraded.input.preference, upgraded.decisionContext, upgraded.input),
        initialMoveMinutes(liveRoute.probe.minutes, upgraded.decisionContext.recommendedSessionMinutes),
        upgraded.input.preference,
        upgraded.decisionContext,
      );
      upgraded.currentCapacity = upgraded.currentMove.minutes;
    }
  }
  upgraded.routeHistory = [
    historyEvent("Decision engine upgraded", "Existing evidence was preserved and future moves now use context-aware ranking.", now),
    ...(stored.routeHistory || upgraded.routeHistory),
  ];
  return upgraded;
}

export function selectRoute(journey, routeId, now = new Date()) {
  const updated = structuredClone(journey);
  const selected = updated.routeCandidates.find((candidate) => candidate.id === routeId);
  if (!selected || selected.id === updated.selectedRouteId || updated.retiredRouteIds.includes(routeId)) return updated;
  updated.selectedRouteId = selected.id;
  updated.route = routeState(selected, "user selected");
  updated.currentMove = setMoveDuration(
    enrichMove(selected.probe, "probe", selected, updated.input.preference, updated.decisionContext, updated.input),
    initialMoveMinutes(selected.probe.minutes, updated.decisionContext.recommendedSessionMinutes),
    updated.input.preference,
    updated.decisionContext,
  );
  updated.currentCapacity = updated.currentMove.minutes;
  updated.decisionNumber += 1;
  updated.updatedAt = now.toISOString();
  updated.routeHistory.unshift(historyEvent("Route changed", `${selected.label} selected to test: ${selected.assumption}`, now));
  return updated;
}

export function resizeCurrentMove(journey, minutes, now = new Date()) {
  const updated = structuredClone(journey);
  const requested = Number(minutes);
  updated.currentMove = setMoveDuration(updated.currentMove, requested, updated.input.preference, updated.decisionContext);
  updated.currentCapacity = requested;
  updated.updatedAt = now.toISOString();
  return updated;
}

export function recordObstacle(journey, obstacle, now = new Date()) {
  const updated = structuredClone(journey);
  const note = obstacle.trim();
  updated.input.constraints = updated.input.constraints === "None recorded yet" ? note : `${updated.input.constraints}; ${note}`;
  updated.decisionContext = diagnoseDecisionContext(updated.input, updated.category, now);
  updated.routeCandidates = buildCandidates(updated.category, updated.input.preference, updated.decisionContext);
  updated.currentMove = setMoveDuration(updated.currentMove, 15, updated.input.preference, updated.decisionContext);
  updated.currentMove.scopeNote = `Constraint absorbed: ${note}. Complete only the smallest real-world version.`;
  updated.currentMove.why = "The destination is unchanged, but the move has been reduced to respect the new constraint without creating backlog.";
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
    routeId: selected?.id || updated.currentMove.routeId,
    routeName: selected?.label || updated.route.name,
    moveTitle: updated.currentMove.title,
    successSignal: updated.currentMove.evidence,
    result,
    note: note.trim(),
  };
  updated.evidenceLog.unshift(entry);
  updated.updatedAt = now.toISOString();
  updated.decisionNumber += 1;
  if (result !== "changed") {
    updated.evidenceMoves = (updated.evidenceMoves || 0) + 1;
    updated.completedMoves = (updated.completedMoves || 0) + 1;
  }

  if (!selected) {
    if (result === "worked") {
      updated.route.status = "ready to restart";
      updated.currentMove = restartMove(updated);
      updated.routeHistory.unshift(historyEvent("Outcome contract reframed", "The revised contract is ready to generate a genuinely new route portfolio.", now));
    } else {
      updated.currentMove = reframeMove(updated);
      updated.routeHistory.unshift(historyEvent("Reframe continued", "The outcome contract still needs one evidence-backed revision before new routes are generated.", now));
    }
    updated.currentCapacity = updated.currentMove.minutes;
    return updated;
  }

  if (result === "worked") {
    updated.uncertaintyRemoved += 1;
    updated.assumptionsResolved = (updated.assumptionsResolved || 0) + 1;
    updated.route.status = "supported";
    updated.currentMove = setMoveDuration(
      enrichMove(selected.advance, "build", selected, updated.input.preference, updated.decisionContext, updated.input),
      initialMoveMinutes(selected.advance.minutes, updated.decisionContext.recommendedSessionMinutes),
      updated.input.preference,
      updated.decisionContext,
    );
    updated.routeHistory.unshift(historyEvent("Route supported", `${selected.label} produced the expected signal.`, now));
  } else if (result === "partial") {
    updated.uncertaintyRemoved += 1;
    updated.route.status = "refining";
    const refined = structuredClone(selected.probe);
    refined.title = `Narrow the signal: ${refined.title.toLowerCase()}`;
    refined.instruction = `Keep what produced a signal and change only one variable. ${refined.instruction}`;
    refined.minutes = Math.max(15, refined.minutes - 10);
    updated.currentMove = setMoveDuration(
      enrichMove(refined, "refine", selected, updated.input.preference, updated.decisionContext, updated.input),
      initialMoveMinutes(refined.minutes, updated.decisionContext.recommendedSessionMinutes),
      updated.input.preference,
      updated.decisionContext,
    );
    updated.routeHistory.unshift(historyEvent("Signal narrowed", "Partial evidence preserved; the next move changes one variable.", now));
  } else if (result === "failed") {
    updated.uncertaintyRemoved += 2;
    updated.assumptionsResolved = (updated.assumptionsResolved || 0) + 1;
    updated.retiredRouteIds = [...new Set([...(updated.retiredRouteIds || []), selected.id])];
    const alternate = updated.routeCandidates
      .filter((candidate) => !updated.retiredRouteIds.includes(candidate.id))
      .sort((a, b) => b.score - a.score)[0];
    if (alternate) {
      updated.selectedRouteId = alternate.id;
      updated.route = routeState(alternate, "redirecting");
      updated.currentMove = setMoveDuration(
        enrichMove(alternate.probe, "alternate", alternate, updated.input.preference, updated.decisionContext, updated.input),
        initialMoveMinutes(alternate.probe.minutes, updated.decisionContext.recommendedSessionMinutes),
        updated.input.preference,
        updated.decisionContext,
      );
      updated.currentMove.why = `The ${selected.label.toLowerCase()} was retired using real evidence. ${alternate.label} is the strongest independent route that remains untested.`;
      updated.routeHistory.unshift(historyEvent("Route retired", `${selected.label} was disproved; ${alternate.label} is now active.`, now));
    } else {
      updated.selectedRouteId = null;
      updated.route = {
        id: "reframe",
        name: "Outcome reframe",
        assumption: "The outcome contract can be reframed without discarding the evidence already earned.",
        description: "All original routes have been tested; the decision space must change.",
        status: "reframing",
      };
      updated.currentMove = reframeMove(updated);
      updated.routeHistory.unshift(historyEvent("Route portfolio exhausted", "All original assumptions were disproved. Crêpes is reframing the decision instead of recycling a failed route.", now));
    }
  } else {
    updated.route.status = "recalibrating";
    updated.currentMove = setMoveDuration(
      enrichMove(selected.probe, "recalibrate", selected, updated.input.preference, updated.decisionContext, updated.input),
      15,
      updated.input.preference,
      updated.decisionContext,
    );
    updated.currentMove.scopeNote = "Restart version: preserve the route with the smallest meaningful contact with reality.";
    updated.currentMove.why = "Circumstances changed. The next move has been resized instead of becoming overdue work.";
    updated.routeHistory.unshift(historyEvent("Reality changed", "The route remains available; the move was reduced for re-entry.", now));
  }

  updated.currentCapacity = updated.currentMove.minutes;
  return updated;
}

export function prepareCurrentMove(journey) {
  const selected = journey.routeCandidates.find((candidate) => candidate.id === journey.selectedRouteId);
  const sourceKit = selected?.kit || {
    title: "Outcome reframe kit",
    intro: "Use the evidence already collected to change the decision space without erasing the journey.",
    checklist: ["Read every retired assumption", "Separate the desired outcome from the original route", "Rewrite one proof condition", "Name one genuinely new route", "Choose whether to continue or stop"],
    draft: "The outcome I still want is [outcome]. The evidence rules out [failed assumptions]. I will change [proof or boundary] and test one genuinely new route.",
  };
  const draft = personalizeDraft(sourceKit.draft, journey);
  const actionBrief = [
    `Outcome: ${journey.input.ambition}`,
    `Proof of success: ${journey.input.evidence}`,
    `Starting point: ${journey.input.startingPoint}`,
    `Unknown to remove: ${journey.decisionContext.bottleneck}`,
    `Route question: ${journey.route.assumption}`,
    `Next move (${journey.currentMove.minutes} minutes): ${journey.currentMove.instruction}`,
    `Stop rule: ${journey.currentMove.stopRule}`,
    `Capture: ${journey.currentMove.evidence}`,
    ...(journey.decisionContext.safetyNote ? [`Safety boundary: ${journey.decisionContext.safetyNote}`] : []),
  ].join("\n");
  return {
    ...structuredClone(sourceKit),
    draft,
    draftLabel: draft.includes("[") ? "Editable draft · complete the brackets" : "Ready-to-use draft",
    actionBrief,
    copyText: `${actionBrief}\n\nOptional draft:\n${draft}`,
    moveTitle: journey.currentMove.title,
    successSignal: journey.currentMove.evidence,
    scopeNote: journey.currentMove.scopeNote || "Complete the core action, then capture exactly what happened.",
    branches: [
      selected ? `Supported → advance the ${selected.label.toLowerCase()}.` : "Supported → generate a new route portfolio.",
      "Partial signal → keep what worked and change one variable.",
      selected ? `Disproved → retire the ${selected.label.toLowerCase()} permanently.` : "Disproved → revise the outcome contract again.",
    ],
  };
}

export function getEvidenceState(journey) {
  const latest = journey.evidenceLog?.[0];
  const count = journey.evidenceLog?.length || 0;
  if (!latest) return { label: "Untested", detail: "No route has earned confidence yet.", strength: 0 };
  if (latest.result === "changed") return { label: "Recalibrating", detail: "Circumstances changed; the route is being resized.", strength: Math.min(3, count) };
  if (latest.result === "failed") return { label: "Route redirected", detail: "Negative evidence removed a weak path.", strength: Math.min(3, count) };
  const supports = journey.evidenceLog.filter((entry) => entry.result === "worked").length;
  if (supports >= 2) return { label: "Repeated support", detail: "The active direction has produced more than one supporting result.", strength: 3 };
  if (supports === 1) return { label: "Early support", detail: "One result supports the route; another test should confirm it.", strength: 2 };
  return { label: "Signal found", detail: "Something moved, but the cause is not yet clear.", strength: 1 };
}

export function exportJourneyMarkdown(journey) {
  const lines = [
    `# Crêpes journey`, "",
    `## Outcome`, journey.input.ambition, "",
    `**Proof of success:** ${journey.input.evidence}`,
    `**Starting point:** ${journey.input.startingPoint}`,
    `**Constraints:** ${journey.input.constraints}`,
    `**Unknown to remove:** ${journey.decisionContext.bottleneck}`,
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

export function diagnoseDecisionContext(input, category = detectHighStakes(input.ambition) ? "highStakes" : classifyGoal(input.ambition), now = new Date()) {
  const normalized = normalizeInput(input);
  const highStakes = detectHighStakes(normalized.ambition);
  const deadlineDays = daysUntil(normalized.deadline, now);
  const urgency = deadlineDays === null ? "open" : deadlineDays <= 30 ? "urgent" : deadlineDays <= 90 ? "near" : "open";
  const recommendedSessionMinutes = normalized.hours <= 1 ? 15 : normalized.hours <= 3 ? 30 : 60;
  const constraintCount = normalized.constraints === "None recorded yet"
    ? 0
    : normalized.constraints.split(/[;,\n]/).filter((part) => part.trim()).length;
  const routeBoosts = inferRouteBoosts(category, normalized.startingPoint);
  return {
    deadlineDays,
    urgency,
    recommendedSessionMinutes,
    weeklyMinutes: normalized.hours * 60,
    constraintCount,
    routeBoosts,
    bottleneck: bottleneckFor(category),
    fitSummary: `Up to ${recommendedSessionMinutes}-minute decisions fit ${normalized.hours} hour${normalized.hours === 1 ? "" : "s"}/week${deadlineDays === null ? " with no artificial deadline" : ` with ${deadlineDays} day${deadlineDays === 1 ? "" : "s"} remaining`}.`,
    highStakesDomain: highStakes?.domain || null,
    safetyNote: highStakes?.boundary || null,
  };
}

function buildCandidates(category, preference, context) {
  return ROUTE_LIBRARY[category].map((candidate) => {
    const result = structuredClone(candidate);
    result.score = scoreMove({ ...result.probe, routeId: result.id }, preference, context);
    result.fitReasons = routeFitReasons(result, context);
    return result;
  });
}

function enrichMove(source, phase, candidate, preference, context, input) {
  const result = structuredClone(source);
  return {
    ...result,
    baseMinutes: result.baseMinutes || result.minutes,
    baseEffort: result.baseEffort || result.effort,
    phase,
    route: candidate.label,
    routeId: candidate.id,
    score: scoreMove({ ...result, routeId: candidate.id }, preference, context),
    why: phase === "build"
      ? `The route produced evidence. This move converts that signal into progress toward “${input.evidence}” without skipping validation.`
      : `${candidate.fitReasons.join(" ")} It tests one fragile assumption while preserving the other routes if reality disagrees.`,
    decisionQuestion: candidate.assumption,
    stopRule: `Stop when the timebox ends. Record the result instead of expanding the scope.`,
    scopeNote: "Complete the core action, then capture exactly what reality returns.",
  };
}

function setMoveDuration(move, minutes, preference, context) {
  const updated = structuredClone(move);
  const requested = Number(minutes);
  const baseMinutes = updated.baseMinutes || updated.minutes;
  const baseEffort = updated.baseEffort || updated.effort;
  const ratio = requested / baseMinutes;
  updated.baseMinutes = baseMinutes;
  updated.baseEffort = baseEffort;
  updated.minutes = requested;
  updated.effort = clamp(Math.round(baseEffort * Math.min(1, ratio)), 1, 10);
  updated.scopeNote = requested <= 15
    ? "Minimum viable move: one example, one person, or one observable test. Preserve contact with reality."
    : requested <= 30
      ? "Focused move: complete the core action and capture one result."
      : "Full move: complete the action, document the evidence, and prepare one follow-up.";
  updated.stopRule = `Stop after ${requested} minutes. Capture what happened; do not turn this into a backlog.`;
  updated.score = scoreMove(updated, preference, context);
  return updated;
}

function reframeMove(journey) {
  const move = {
    title: "Reframe the outcome before choosing another route",
    instruction: "Review the evidence from all three routes. Keep the desired outcome, but revise one proof condition, boundary, or starting assumption so the next route portfolio is genuinely different.",
    evidence: "One revised outcome contract or one evidence-backed decision to stop.",
    minutes: 30,
    baseMinutes: 30,
    progress: 6,
    information: 10,
    options: 10,
    effort: 3,
    baseEffort: 3,
    risk: 1,
    reversibility: 10,
    phase: "reframe",
    route: "Outcome reframe",
    routeId: "reframe",
    why: "Every original route has been disproved. Reusing one would ignore evidence; reframing changes the decision space while preserving what was learned.",
    decisionQuestion: "Which part of the outcome contract must change for a genuinely new route to exist?",
    scopeNote: "Change one part of the contract, not the entire ambition.",
    stopRule: "Stop after one evidence-backed revision. Do not generate another generic task list.",
  };
  move.score = scoreMove(move, journey.input.preference, journey.decisionContext);
  return move;
}

function restartMove(journey) {
  const move = {
    title: "Generate a fresh route portfolio from the revised contract",
    instruction: "Export this journey to preserve its evidence, then start a different goal using the revised outcome contract you just created.",
    evidence: "A new route portfolio whose assumptions do not repeat any retired route.",
    minutes: 15,
    baseMinutes: 15,
    progress: 8,
    information: 9,
    options: 10,
    effort: 2,
    baseEffort: 2,
    risk: 1,
    reversibility: 10,
    phase: "restart",
    route: "Outcome reframe",
    routeId: "reframe",
    why: "The decision space has changed. A fresh portfolio prevents old assumptions from leaking back into the plan.",
    decisionQuestion: "Do the new routes test genuinely different assumptions?",
    scopeNote: "Preserve the old evidence; only the contract and route portfolio restart.",
    stopRule: "Stop after the new portfolio is generated. Choose only one route to test.",
  };
  move.score = scoreMove(move, journey.input.preference, journey.decisionContext);
  return move;
}

function normalizeInput(input = {}) {
  return {
    ambition: String(input.ambition || "").trim(),
    evidence: String(input.evidence || "").trim(),
    startingPoint: String(input.startingPoint || "Not provided yet").trim() || "Not provided yet",
    deadline: input.deadline || "No fixed date",
    hours: clamp(Number(input.hours) || 3, 1, 80),
    constraints: String(input.constraints || "None recorded yet").trim() || "None recorded yet",
    preference: PREFERENCE_WEIGHTS[input.preference] ? input.preference : "confidence",
  };
}

function inferRouteBoosts(category, startingPoint) {
  const normalized = startingPoint.toLowerCase();
  return Object.fromEntries(Object.entries(ROUTE_CONTEXT_TERMS[category]).map(([routeId, terms]) => {
    const matches = terms.filter((term) => normalized.includes(term)).length;
    return [routeId, Math.min(12, matches * 4)];
  }));
}

function routeFitReasons(candidate, context) {
  const reasons = [];
  if ((context.routeBoosts[candidate.id] || 0) > 0) reasons.push("Matches signals in your starting point.");
  reasons.push(candidate.probe.minutes <= context.recommendedSessionMinutes
    ? `Fits inside your ${context.recommendedSessionMinutes}-minute decision window.`
    : `Can be reduced to your ${context.recommendedSessionMinutes}-minute decision window.`);
  if (context.urgency === "urgent" && candidate.probe.minutes <= 30) reasons.push("Creates evidence quickly for the near deadline.");
  return reasons;
}

function bottleneckFor(category) {
  return {
    business: "whether a specific person will act or pay for this outcome",
    career: "which proof real opportunities repeatedly reward",
    learning: "the first observable skill gap blocking a real performance",
    personal: "the first real-life friction preventing repeatable progress",
    highStakes: "which qualified source can verify the next decision within a safe boundary",
  }[category];
}

function initialMoveMinutes(sourceMinutes, recommendedMinutes) {
  const allowed = [15, 30, 60].filter((minutes) => minutes <= recommendedMinutes);
  return allowed.sort((a, b) => Math.abs(sourceMinutes - a) - Math.abs(sourceMinutes - b) || a - b)[0] || 15;
}

function personalizeDraft(draft, journey) {
  const ambition = journey.input.ambition.replace(/^I want to\s+/i, "");
  const replacements = {
    "[observable outcome]": ambition,
    "[outcome]": ambition,
    "[role/outcome]": ambition,
    "[result]": journey.input.evidence,
    "[standard]": journey.input.evidence,
    "[timebox]": `${journey.currentMove.minutes} minutes`,
    "[starting state]": journey.input.startingPoint,
    "[task]": ambition,
  };
  return Object.entries(replacements).reduce((text, [token, value]) => text.replaceAll(token, value), draft);
}

function daysUntil(value, now) {
  if (!value || value === "No fixed date") return null;
  const target = new Date(`${value}T23:59:59`);
  if (Number.isNaN(target.getTime())) return null;
  return Math.max(0, Math.ceil((target.getTime() - now.getTime()) / 86_400_000));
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
