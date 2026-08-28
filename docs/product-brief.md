# Crêpes product brief

## Product promise

Given the user's desired outcome and current circumstances, Crêpes compares credible ways forward, selects the most useful move to make now, prepares it, explains why, and adapts from real evidence.

## Design thesis

Unknown goals are search problems before they are execution problems. A static plan commits to a route before the route has earned confidence. Crêpes therefore optimizes for verified outcome movement, useful information, and preserved future options—not the number of tasks completed.

## The public method: the Crêpes Loop

```text
DEFINE  → Make success observable and protect constraints.
COMPARE → Keep multiple routes alive and expose assumptions.
MOVE    → Execute the best decision the current capacity supports.
READ    → Capture observable results, including negative evidence.
ADAPT   → Support, refine, retire, or resize the route.
   ↑__________________________________________________________|
```

## Move value

The prototype ranks moves using:

```text
progress + information gained + options preserved + reversibility
-----------------------------------------------------------------
                 effort + risk + time cost
```

The displayed number is **Decision Fit**, not a probability of success. It ranks candidate moves against the user's stated priority and constraints. A production system should validate ranking quality against outcome data and never manufacture probabilistic certainty.

## Product architecture

Crêpes separates four kinds of state that ordinary task systems often mix together:

- **Outcome contract:** What the user wants and what would prove it.
- **Route portfolio:** Independent ways the outcome might be reached and what each assumes.
- **Decision state:** The current move, capacity, rationale, and proof signal.
- **Evidence ledger:** What actually happened and why the route changed.

This creates an auditable learning system. AI can propose routes and prepare work, but it cannot silently rewrite success, hide assumptions, or claim that an external action happened.

## Principles

- One decision at a time.
- Test fragile assumptions early.
- Treat negative evidence as useful progress.
- Prefer reversible moves while confidence is low.
- Absorb changed circumstances without creating guilt or backlog.
- Separate known facts, assumptions, recommendations, and approved actions.
- Keep the definition of success under user control.
- Escalate medical, legal, financial, and other high-stakes decisions to qualified humans.

## Current product capabilities

- Three candidate routes for every supported goal domain
- User-selectable optimization for confidence, speed, or upside
- Explicit assumption under test for each route
- Capacity-aware move resizing
- Prepared scripts, briefs, and checklists
- Automatic route switching when evidence disproves an assumption
- Constraint absorption when circumstances change
- Evidence ledger, decision trail, and portable Markdown export

## Product learning goals

The first product test should answer:

1. Do users attempt a single evidence-seeking move more often than tasks in a generated plan?
2. Does the rationale increase trust without creating cognitive overhead?
3. Do users interpret negative results as useful learning?
4. Does recalculation produce a meaningfully better next move?
5. Can users report evidence in under thirty seconds?

## Primary metrics

- Time to first meaningful action
- Recommended moves attempted
- Verified outcome movement per hour of user effort
- Weak assumptions discovered before major investment
- Median check-in time
- Goal advancement within the user's target window

## Next technical increment

Add a server-side route generator that returns typed candidate routes, source provenance, assumptions, risks, and prepared artifacts. The local decision boundary remains authoritative for user constraints, reversibility, approval requirements, and high-stakes escalation. Replace device-only storage with user-owned encrypted persistence only after the local method demonstrates meaningful outcome movement.

## Intellectual foundations

Crêpes adapts ideas from adaptive experiment design, constrained goal models, real-options thinking, and feedback control into a plain-language consumer product. These fields support choosing informative interventions, representing alternate goal refinements, preserving options under uncertainty, and updating action from observed state. The product must still validate its own method empirically rather than borrowing scientific credibility from adjacent fields.
