# Crêpes architecture

## System boundary

The current product is a local-first browser application. It contains no authentication, server database, remote model, or external action connector. User journey state remains in browser storage and can be exported as Markdown.

## Core state model

Crêpes separates four concerns:

### Outcome contract

- Ambition in the user's own language
- Current starting point, including prior attempts, assets, access, and obstacles
- Observable proof of success
- Target date
- Weekly capacity
- Constraints
- Optimization preference

### Route portfolio

Each route contains:

- Independent strategy identifier
- Description and ideal use case
- Explicit assumption
- Probe move and advancement move
- Preparation kit
- Decision Fit score
- Context-fit explanation

The active route is selected by the engine or explicitly by the user. Starting-point signals, weekly capacity, deadline pressure, and constraint load influence ranking. Alternatives remain available until evidence retires them permanently. If every route is disproved, the engine opens an outcome-reframing move instead of recycling a failed path.

High-stakes medical, legal, consequential financial, and crisis-sensitive ambitions use a separate bounded portfolio. These routes may organize facts, prepare decision questions, and identify qualified support; they cannot diagnose, prescribe, determine rights, or recommend consequential financial action.

### Decision state

- Active route and status
- Current move
- Expected proof signal
- Time, effort, risk, information, options, and reversibility attributes
- Explanation and scope note
- Highest-value unknown, timebox, stop rule, and evidence-dependent branches
- Decision sequence number

### Evidence ledger

Evidence entries are append-only in product behavior. Each entry records the route, move, expected signal, result category, observation, and time. A separate decision trail explains every route change or constraint recalculation.

## Decision engine

The engine is implemented as pure JavaScript functions in `src/engine.js`. UI code passes complete journey state into a transition and receives a new state object. This makes route changes deterministic, testable, and portable to a future server boundary.

Key transitions:

- `createJourney`
- `selectRoute`
- `resizeCurrentMove`
- `recordObstacle`
- `recordResult`
- `upgradeJourney`

## Future AI boundary

A model-assisted generator should return typed candidates containing:

- Claim and source provenance
- Route assumptions
- Expected evidence
- Preconditions and dependencies
- Time, cost, risk, reversibility, and information estimates
- Required approvals
- High-stakes classification

The local policy layer should reject malformed candidates, enforce user constraints, separate drafts from external actions, and retain an auditable decision record. The model should propose; it should not silently redefine success or claim execution.

## Persistence evolution

1. Current: device-local browser storage and Markdown export.
2. Next: versioned local database with encrypted backup.
3. Later: opt-in encrypted account sync with deletion and export controls.

Durable cloud storage should not precede a clear privacy model and demonstrated product value.
