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
- Starting-point, capacity, deadline, and constraint-aware route ranking
- Explicit diagnosis of the next uncertainty worth removing
- User-selectable optimization for confidence, speed, or upside
- Explicit assumption under test for each route
- Capacity-aware move resizing
- Personalized action briefs with timeboxes, stop rules, and evidence branches
- Automatic route switching when evidence disproves an assumption
- Permanent route retirement and outcome reframing when the portfolio is exhausted
- Bounded evidence, question-preparation, and qualified-human routes for high-stakes goals
- Constraint absorption when circumstances change
- Evidence ledger, decision trail, and portable Markdown export

## Target users

The initial wedge is ambitious independent people entering unfamiliar territory, especially first-time freelancers, founders, and creators pursuing a first client, paid pilot, or validated offer. Their outcomes are observable, credible routes can be tested quickly, and wasted work is expensive enough to make the value obvious.

Secondary users are career changers, self-directed learners, and people coordinating a substantial personal transition. High-stakes users receive bounded preparation and qualified-human routes rather than unsupported advice.

## User journey

1. State the desired outcome in the user's own words.
2. Define observable proof, the real starting point, capacity, deadline, and constraints.
3. Compare three independent routes and the assumption behind each.
4. Choose or accept one prepared, time-boxed move aimed at the highest-value unknown.
5. Capture the observable result in under thirty seconds.
6. Advance, narrow, retire, resize, or reframe from that evidence.
7. Repeat until the outcome is proven, deliberately changed, or consciously stopped.

## Simple MVP

The current local-first application is the MVP: contextual route selection across supported goal domains, one prepared move at a time, four evidence outcomes, permanent route retirement, outcome reframing, and Markdown export. It deliberately excludes accounts, cloud sync, external actions, and opaque model calls so the core method can be evaluated before infrastructure or automation hides whether it works.

## AI and automation

AI should expand the route portfolio, research domain-specific options with source provenance, challenge duplicate assumptions, and prepare artifacts such as briefs, questions, checklists, and drafts. Automation may resize work from calendar capacity and capture evidence from explicitly approved read-only sources.

The deterministic policy layer remains authoritative. AI cannot redefine success, conceal uncertainty, reactivate disproved routes, cross a high-stakes boundary, or claim an external action occurred. Sending, booking, purchasing, publishing, and other consequential actions remain separately approved and verified states.

## Business model

- **Free local core:** one active journey, the complete Crêpes Loop, local storage, and export.
- **Crêpes Pro:** encrypted multi-device journeys, model-assisted route research, deeper preparation, and user-approved integrations.
- **Professional workspace:** outcome portfolios and evidence trails for coaches, consultants, and small teams without turning the product into task surveillance.

Subscription revenue is better aligned than success fees, advertising, or selling user data: Crêpes should earn money by improving decision quality and removing friction, never by encouraging more activity or claiming credit for outcomes it cannot verify.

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

Add a server-side route generator that returns typed candidate routes, source provenance, assumptions, risks, and prepared artifacts. The local contextual ranking and transition boundary remains authoritative for user constraints, reversibility, approval requirements, and high-stakes escalation. Replace device-only storage with user-owned encrypted persistence only after the local method demonstrates meaningful outcome movement.

## Intellectual foundations

Crêpes adapts ideas from adaptive experiment design, constrained goal models, real-options thinking, and feedback control into a plain-language consumer product. These fields support choosing informative interventions, representing alternate goal refinements, preserving options under uncertainty, and updating action from observed state. The product must still validate its own method empirically rather than borrowing scientific credibility from adjacent fields.
