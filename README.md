# Crêpes

**Stack evidence. Reach anything.**

Crêpes is an adaptive achievement engine for people who know what they want to achieve but may not know how to get there.

Instead of generating one plausible plan and hoping it survives contact with reality, it runs the **Crêpes Loop**:

1. **Define** observable success and real constraints.
2. **Compare** three viable routes and their assumptions.
3. **Move** at the current bottleneck using a prepared action kit.
4. **Read** what actually happened as evidence.
5. **Adapt** the route without losing context or creating backlog.

## Run locally

Requirements: Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite.

## Verify

```bash
npm test
npm run build
```

## MVP scope

The current prototype supports:

- One active goal
- A two-step Outcome Contract
- Goal-domain classification across business, career, learning, and personal ambitions
- Three comparable routes optimized for confidence, speed, or upside
- Visible assumptions and a transparent Decision Fit score
- Instant move resizing for 15, 30, or 60 minutes
- Ready-to-use action kits that remove preparation friction
- Four check-in outcomes
- Evidence-based route retirement, refinement, or advancement
- On-demand obstacle absorption
- Append-only evidence and decision histories
- Markdown journey export
- Automatic migration from the original prototype
- Local browser persistence
- Responsive, accessible UI

It intentionally excludes authentication, external integrations, autonomous actions, multiple goals, streaks, and habit tracking.

## Project structure

```text
src/engine.js      Decision and route-recalculation logic
src/main.js        UI rendering and interaction
src/styles.css     Responsive product interface
test/engine.test.js Decision-engine tests
docs/product-brief.md Product strategy and MVP boundaries
```

## Important limitation

This version uses a transparent local decision engine rather than a remote AI model. That makes the core method testable without API keys. A production version can add model-assisted route generation behind the same decision boundary while preserving explicit assumptions, source provenance, and user approval for external actions.
