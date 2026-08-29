import test from "node:test";
import assert from "node:assert/strict";
import {
  classifyGoal,
  createJourney,
  detectHighStakes,
  diagnoseDecisionContext,
  exportJourneyMarkdown,
  getEvidenceState,
  prepareCurrentMove,
  recordObstacle,
  recordResult,
  resizeCurrentMove,
  scoreMove,
  selectRoute,
  upgradeJourney,
} from "../src/engine.js";

const input = {
  ambition: "I want to find five paying clients for my design service",
  evidence: "Five invoices paid",
  startingPoint: "I have a design portfolio but no clients or audience yet",
  deadline: "2026-12-31",
  hours: 4,
  constraints: "No paid advertising",
  preference: "confidence",
};

test("classifies common goal domains", () => {
  assert.equal(classifyGoal(input.ambition), "business");
  assert.equal(classifyGoal("Learn Japanese for an exam"), "learning");
  assert.equal(classifyGoal("Get hired for a new career role"), "career");
  assert.equal(classifyGoal("Organise my home"), "personal");
});

test("high-stakes goals stay inside a qualified-human boundary", () => {
  const journey = createJourney({
    ...input,
    ambition: "I want to choose the right cancer treatment",
    evidence: "A treatment decision reviewed with my specialist",
    startingPoint: "I have test results and an upcoming appointment",
  });
  assert.equal(journey.category, "highStakes");
  assert.equal(journey.selectedRouteId, "qualified");
  assert.equal(journey.decisionContext.highStakesDomain, "medical");
  assert.match(journey.decisionContext.safetyNote, /cannot diagnose/i);
  assert.match(prepareCurrentMove(journey).actionBrief, /Safety boundary:/i);
});

test("ordinary learning goals do not trigger the high-stakes boundary", () => {
  assert.equal(detectHighStakes("I want to learn financial modelling for work"), null);
  assert.equal(createJourney({ ...input, ambition: "Learn financial modelling for work" }).category, "learning");
});

test("creates a journey with three comparable routes", () => {
  const journey = createJourney(input, new Date("2026-08-27T00:00:00Z"));
  assert.equal(journey.version, 3);
  assert.equal(journey.category, "business");
  assert.equal(journey.routeCandidates.length, 3);
  assert.equal(journey.currentMove.phase, "probe");
  assert.equal(journey.decisionContext.recommendedSessionMinutes, 60);
  assert.match(journey.decisionContext.bottleneck, /act or pay/i);
  assert.ok(journey.routeCandidates.every((candidate) => candidate.score >= 35 && candidate.score <= 98));
  assert.ok(journey.routeCandidates.every((candidate) => candidate.fitReasons.length >= 1));
  assert.ok(journey.routeCandidates.some((candidate) => candidate.id === journey.selectedRouteId));
});

test("starting assets materially change which route ranks first", () => {
  const journey = createJourney({
    ...input,
    startingPoint: "I have a newsletter audience, a strong network, former clients, and warm referrals",
  });
  assert.equal(journey.selectedRouteId, "network");
  assert.match(journey.currentMove.why, /starting point/i);
});

test("weekly capacity constrains the first move without weakening the outcome", () => {
  const journey = createJourney({ ...input, hours: 1 });
  assert.equal(journey.decisionContext.recommendedSessionMinutes, 15);
  assert.equal(journey.currentMove.minutes, 15);
  assert.equal(journey.input.evidence, input.evidence);
  assert.match(journey.currentMove.stopRule, /15 minutes/i);
});

test("deadline pressure is explicit decision context", () => {
  const context = diagnoseDecisionContext(
    { ...input, deadline: "2026-09-10" },
    "business",
    new Date("2026-08-27T00:00:00Z"),
  );
  assert.equal(context.urgency, "urgent");
  assert.equal(context.deadlineDays, 15);
  assert.match(context.fitSummary, /15 days remaining/i);
});

test("a user can choose an alternate route with a fresh decision trail", () => {
  const journey = createJourney(input);
  const alternate = journey.routeCandidates.find((candidate) => candidate.id !== journey.selectedRouteId);
  const next = selectRoute(journey, alternate.id);
  assert.equal(next.selectedRouteId, alternate.id);
  assert.equal(next.route.status, "user selected");
  assert.equal(next.currentMove.routeId, alternate.id);
  assert.equal(next.routeHistory[0].title, "Route changed");
});

test("current capacity resizes a move without changing the outcome", () => {
  const journey = createJourney(input);
  const resized = resizeCurrentMove(journey, 15);
  assert.equal(resized.currentMove.minutes, 15);
  assert.equal(resized.input.evidence, journey.input.evidence);
  assert.match(resized.currentMove.scopeNote, /minimum viable move/i);
});

test("a supported result advances from probe to build", () => {
  const journey = createJourney(input);
  const next = recordResult(journey, "worked", "Three people described the same problem.");
  assert.equal(next.currentMove.phase, "build");
  assert.equal(next.route.status, "supported");
  assert.equal(next.evidenceLog.length, 1);
  assert.equal(next.evidenceMoves, 1);
  assert.equal(next.assumptionsResolved, 1);
  assert.equal(getEvidenceState(next).label, "Early support");
});

test("negative evidence retires one route and activates another", () => {
  const journey = createJourney(input);
  const previousRoute = journey.selectedRouteId;
  const next = recordResult(journey, "failed", "Nobody experiences the assumed problem.");
  assert.notEqual(next.selectedRouteId, previousRoute);
  assert.equal(next.currentMove.phase, "alternate");
  assert.equal(next.uncertaintyRemoved, 2);
  assert.equal(next.evidenceMoves, 1);
  assert.deepEqual(next.retiredRouteIds, [previousRoute]);
  assert.equal(next.routeHistory[0].title, "Route retired");
});

test("disproved routes never return and exhausting the portfolio triggers a reframe", () => {
  let journey = createJourney(input);
  const testedRoutes = [];
  for (let index = 0; index < 3; index += 1) {
    testedRoutes.push(journey.selectedRouteId);
    journey = recordResult(journey, "failed", `Route ${index + 1} produced no signal.`);
  }
  assert.equal(new Set(testedRoutes).size, 3);
  assert.equal(journey.retiredRouteIds.length, 3);
  assert.equal(journey.selectedRouteId, null);
  assert.equal(journey.currentMove.phase, "reframe");
  assert.match(journey.currentMove.why, /reusing one would ignore evidence/i);
});

test("a successful reframe leads to a controlled fresh portfolio", () => {
  let journey = createJourney(input);
  for (let index = 0; index < 3; index += 1) {
    journey = recordResult(journey, "failed", `Route ${index + 1} produced no signal.`);
  }
  journey = recordResult(journey, "worked", "I revised the proof condition around retained clients.");
  assert.equal(journey.route.status, "ready to restart");
  assert.equal(journey.currentMove.phase, "restart");
  assert.match(journey.currentMove.instruction, /export this journey/i);
});

test("retired routes cannot be manually reactivated", () => {
  const journey = createJourney(input);
  const retiredRoute = journey.selectedRouteId;
  const redirected = recordResult(journey, "failed", "The assumption was disproved.");
  const unchanged = selectRoute(redirected, retiredRoute);
  assert.equal(unchanged.selectedRouteId, redirected.selectedRouteId);
  assert.notEqual(unchanged.selectedRouteId, retiredRoute);
});

test("new obstacles are absorbed into scope and constraints", () => {
  const journey = createJourney(input);
  const next = recordObstacle(journey, "Only twenty minutes available this week");
  assert.match(next.input.constraints, /twenty minutes/i);
  assert.ok(next.currentMove.minutes <= 20);
  assert.equal(next.route.status, "recalibrated");
  assert.equal(next.decisionContext.constraintCount, 2);
});

test("preparation produces a ready-to-use kit", () => {
  const journey = createJourney(input);
  const kit = prepareCurrentMove(journey);
  assert.ok(kit.checklist.length >= 4);
  assert.ok(kit.draft.length > 40);
  assert.equal(kit.successSignal, journey.currentMove.evidence);
  assert.match(kit.actionBrief, /Five invoices paid/);
  assert.match(kit.actionBrief, /design portfolio/i);
  assert.match(kit.actionBrief, /Stop rule:/);
  assert.equal(kit.branches.length, 3);
});

test("journey export includes evidence and decisions", () => {
  const journey = recordResult(createJourney(input), "partial", "One promising reply.");
  const markdown = exportJourneyMarkdown(journey);
  assert.match(markdown, /# Crêpes journey/);
  assert.match(markdown, /One promising reply/);
  assert.match(markdown, /design portfolio/i);
  assert.match(markdown, /Unknown to remove/);
  assert.match(markdown, /Decision history/);
});

test("v1 journeys upgrade without losing evidence", () => {
  const legacy = {
    id: "legacy",
    createdAt: "2026-08-20T00:00:00.000Z",
    input,
    evidenceLog: [{ id: "e1", at: "2026-08-21T00:00:00.000Z", result: "worked", moveTitle: "Old move", note: "It worked" }],
    progress: 19,
  };
  const upgraded = upgradeJourney(legacy);
  assert.equal(upgraded.version, 3);
  assert.equal(upgraded.id, "legacy");
  assert.equal(upgraded.evidenceLog.length, 1);
  assert.equal(upgraded.evidenceMoves, 1);
  assert.equal(upgraded.input.startingPoint, input.startingPoint);
});

test("migration never reactivates a route already disproved by evidence", () => {
  const current = createJourney(input);
  const disprovedRoute = current.selectedRouteId;
  const legacy = {
    ...current,
    version: 2,
    evidenceLog: [{
      id: "failed-route",
      at: "2026-08-28T00:00:00.000Z",
      routeId: disprovedRoute,
      routeName: current.route.name,
      moveTitle: current.currentMove.title,
      result: "failed",
      note: "The expected signal did not appear.",
    }],
  };
  const upgraded = upgradeJourney(legacy);
  assert.ok(upgraded.retiredRouteIds.includes(disprovedRoute));
  assert.notEqual(upgraded.selectedRouteId, disprovedRoute);
  assert.equal(upgraded.currentMove.phase, "alternate");
});

test("move scoring rewards upside and penalizes cost", () => {
  const lean = { progress: 8, information: 8, options: 8, reversibility: 9, effort: 2, risk: 1, minutes: 20 };
  const heavy = { ...lean, effort: 8, risk: 6, minutes: 180 };
  assert.ok(scoreMove(lean) > scoreMove(heavy));
});
