import test from "node:test";
import assert from "node:assert/strict";
import {
  classifyGoal,
  createJourney,
  exportJourneyMarkdown,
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

test("creates a journey with three comparable routes", () => {
  const journey = createJourney(input, new Date("2026-08-27T00:00:00Z"));
  assert.equal(journey.version, 2);
  assert.equal(journey.category, "business");
  assert.equal(journey.routeCandidates.length, 3);
  assert.equal(journey.currentMove.phase, "probe");
  assert.ok(journey.routeCandidates.every((candidate) => candidate.score >= 35 && candidate.score <= 98));
  assert.ok(journey.routeCandidates.some((candidate) => candidate.id === journey.selectedRouteId));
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
  assert.ok(next.progress > journey.progress);
});

test("negative evidence retires one route and activates another", () => {
  const journey = createJourney(input);
  const previousRoute = journey.selectedRouteId;
  const next = recordResult(journey, "failed", "Nobody experiences the assumed problem.");
  assert.notEqual(next.selectedRouteId, previousRoute);
  assert.equal(next.currentMove.phase, "alternate");
  assert.equal(next.uncertaintyRemoved, 2);
  assert.equal(next.routeHistory[0].title, "Route retired");
});

test("new obstacles are absorbed into scope and constraints", () => {
  const journey = createJourney(input);
  const next = recordObstacle(journey, "Only twenty minutes available this week");
  assert.match(next.input.constraints, /twenty minutes/i);
  assert.ok(next.currentMove.minutes <= 20);
  assert.equal(next.route.status, "recalibrated");
});

test("preparation produces a ready-to-use kit", () => {
  const journey = createJourney(input);
  const kit = prepareCurrentMove(journey);
  assert.ok(kit.checklist.length >= 4);
  assert.ok(kit.draft.length > 40);
  assert.equal(kit.successSignal, journey.currentMove.evidence);
});

test("journey export includes evidence and decisions", () => {
  const journey = recordResult(createJourney(input), "partial", "One promising reply.");
  const markdown = exportJourneyMarkdown(journey);
  assert.match(markdown, /# Crêpes journey/);
  assert.match(markdown, /One promising reply/);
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
  assert.equal(upgraded.version, 2);
  assert.equal(upgraded.id, "legacy");
  assert.equal(upgraded.evidenceLog.length, 1);
  assert.equal(upgraded.progress, 19);
});

test("move scoring rewards upside and penalizes cost", () => {
  const lean = { progress: 8, information: 8, options: 8, reversibility: 9, effort: 2, risk: 1, minutes: 20 };
  const heavy = { ...lean, effort: 8, risk: 6, minutes: 180 };
  assert.ok(scoreMove(lean) > scoreMove(heavy));
});
