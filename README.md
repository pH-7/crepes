<p align="center">
  <img src="assets/crepes-banner.png" alt="Abstract layers of evidence forming a clear route" width="100%">
</p>

<h1 align="center">Crêpes</h1>

<p align="center">
  <strong>Stack evidence. Reach anything.</strong><br>
  An adaptive achievement engine for people who know what they want—but may not know how to get there.
</p>

<p align="center">
  <img alt="Stage: private prototype" src="https://img.shields.io/badge/stage-private%20prototype-1b493c?style=flat-square">
  <img alt="Tests: 20 passing" src="https://img.shields.io/badge/tests-20%20passing-d7f06a?style=flat-square&labelColor=1b493c">
  <img alt="Built with JavaScript" src="https://img.shields.io/badge/JavaScript-ES%20modules-f16b3a?style=flat-square&labelColor=1b493c">
  <img alt="Local-first" src="https://img.shields.io/badge/data-local--first-f6f4ed?style=flat-square&labelColor=1b493c">
</p>

---

## The problem

Most goal tools assume the user already knows the route. They help organize tasks, schedule work, or maintain motivation—but an organized plan can still be the wrong plan.

Crêpes starts from a different principle:

> **I know what I want to achieve, but I may not know how to get there.**

It treats an ambition as a pathfinding problem under uncertainty. Rather than generating one long task list, Crêpes keeps several routes alive, exposes what each route assumes, and recommends the move that creates the most useful progress or evidence now.

## The Crêpes Loop

```text
DEFINE  → Make success observable and protect real constraints.
COMPARE → Keep multiple routes alive and expose assumptions.
MOVE    → Execute the best decision current capacity supports.
READ    → Capture observable results—including negative evidence.
ADAPT   → Support, refine, retire, or resize the route.
   ↑__________________________________________________________|
```

Every move adds one thin layer of evidence. Over time, those layers become a route the user has earned confidence in.

## What makes it different

| Typical product | What it optimizes | What Crêpes adds |
| --- | --- | --- |
| To-do list | Organization | Decides what deserves to become a task |
| AI planner | Plausible decomposition | Keeps independent routes and tests assumptions |
| Habit tracker | Consistency | Distinguishes repetition from outcome movement |
| AI coach | Reflection and encouragement | Produces an executable, evidence-seeking move |
| Autonomous agent | Completing an assigned action | Helps determine which action should be assigned |

Crêpes is designed around **verified outcome movement per hour of user effort**, not the size of a backlog or the length of a streak. That is the product's north-star metric; validating it against real outcomes is still future work.

## Current capabilities

- Outcome Contract with starting point, observable proof, capacity, deadline, and constraints
- Goal classification across business, career, learning, and personal ambitions
- Three independent candidate routes for every supported goal type
- Context-aware ranking using starting assets, weekly capacity, deadline pressure, and constraint load
- Explicit diagnosis of the highest-value unknown to remove next
- Optimization for **confidence**, **speed**, or **upside**
- Visible assumptions and explainable Decision Fit scoring
- Capacity-aware moves that resize to 15, 30, or 60 minutes
- Personalized action briefs with a timebox, stop rule, proof signal, and evidence-dependent branches
- Four evidence outcomes: supported, partial signal, disproved, or circumstances changed
- Automatic route advancement, refinement, permanent retirement, and recovery
- Outcome reframing when every original route has been disproved
- Qualified-human boundaries for medical, legal, consequential financial, and crisis-sensitive goals
- Append-only evidence ledger and decision trail
- Portable Markdown journey export
- Local-first browser persistence with automatic schema migration
- Responsive interface with reduced-motion support

## A 60-second example

Enter:

> “I want five paying clients for my design service.”

Crêpes might compare:

1. **Demand route** — speak to likely customers before building.
2. **Leverage route** — use existing trust and warm access.
3. **Proof route** — create a small before-and-after demonstration.

Each route shows what must be true, who it suits, and how strongly it fits the user's priority. If the first route produces negative evidence, Crêpes preserves the learning, retires the assumption, and activates the strongest independent alternative.

Negative evidence becomes progress because it prevents larger wasted commitments.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Vite prints the local URL when the application is ready.

## Validate

```bash
npm test
npm run build
```

The decision engine currently has 20 tests covering intent and high-stakes classification, contextual route generation, starting-asset ranking, deadline and capacity pressure, route choice, permanent retirement, portfolio exhaustion and restart, positive and negative evidence, constraint absorption, move preparation, export, safe migration, and scoring behavior.

## Architecture

```text
src/engine.js         Route portfolio, scoring, adaptation, export
src/main.js           Product rendering, state, interaction, migration
src/styles.css        Responsive visual system
test/engine.test.js   Decision-engine behavior tests
docs/                 Product thesis, public story, architecture
```

The current prototype deliberately uses a transparent local decision engine. Future model-assisted route generation will sit behind the same typed decision boundary so user constraints, source provenance, reversibility, and external-action approval remain enforceable.

## Decision Fit

The displayed score ranks moves; it does **not** predict success.

```text
progress + information + options preserved + reversibility
----------------------------------------------------------
                effort + risk + time
```

Weights change according to whether the user prioritizes confidence, speed, or upside. Starting-point signals, capacity fit, deadline pressure, and constraint load then adjust the ranking. The heuristic must be validated against real outcome data before any scientific or predictive claim is made.

## Trust principles

- The user owns the definition of success.
- Assumptions remain visible.
- Recommendations and verified evidence are distinct.
- Negative results are never disguised as wins.
- External actions require explicit approval.
- Medical, legal, financial, and other high-stakes decisions must escalate to qualified humans.
- Local preparation, upload, and publication are separate states.

## Product documents

- [Product brief](docs/product-brief.md)
- [Public story and positioning](docs/public-story.md)
- [Technical architecture](docs/architecture.md)
- [Roadmap](docs/roadmap.md)
- [Security policy](SECURITY.md)

## ...Why Crepes is personal?

<p align="center">
  <img src="assets/pierre-henry-crepes-story.png" alt="Pierre-Henry enjoying a crêpe beside a close-up of his favorite Crêpe Mikado with hot chocolate" width="100%">
</p>

I have loved crêpes since I was five. They are deeply connected to my childhood and some of my warmest memories. My forever favorite is the **Crêpe Mikado**: warm crêpes covered with dark melted hot chocolate and served with ice cream. 🍫🍨

That personal story inspired the name. Just as a memorable stack of crêpes is built one thin layer at a time, meaningful achievements are built by stacking useful evidence—one decisive layer after another.

## Author

Made with ❤️ by **[Pierre-Henry Soria](https://pierrehenry.be)**. A super passionate & enthusiastic problem-solver engineer. Also a true cheese 🧀, ristretto ☕️, and dark chocolate lover! 😋

[![@phenrysay][x-icon]](https://x.com/phenrysay "Follow Me on X") [![pH-7][github-icon]](https://github.com/pH-7 "Follow Me on GitHub") [![YouTube Tech Videos][youtube-icon]](https://www.youtube.com/@pH7Programming "My YouTube Tech Channel") [![BlueSky][bsky-icon]](https://bsky.app/profile/ph7.me "Follow Me on BlueSky")

## Status

Crêpes is an early private prototype. The core method is implemented and testable; authentication, encrypted multi-device persistence, model-assisted route research, external integrations, and validated outcome studies are intentionally future work.

---

<p align="center"><strong>Crêpes — stack evidence, not tasks.</strong></p>


<!-- GitHub's Markdown reference links -->
[x-icon]: https://img.shields.io/badge/x-000000?style=for-the-badge&logo=x
[bsky-icon]: https://img.shields.io/badge/BlueSky-000000?style=for-the-badge&logo=bluesky&logoColor=white
[github-icon]: https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white
[youtube-icon]: https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white

