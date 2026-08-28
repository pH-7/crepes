# Security policy

## Current status

Crêpes is an early private prototype. It stores journey data locally in the user's browser and does not currently operate a hosted backend, account system, external action connector, or AI API.

## Reporting a vulnerability

Please do not open a public issue for a suspected vulnerability or accidental data exposure. Use GitHub's private vulnerability reporting for this repository when available, or contact the repository owner through an already verified private channel.

Include:

- A concise description of the issue
- Reproduction steps
- Expected and observed behavior
- Potential impact
- Any suggested mitigation

Do not include real credentials, personal data, or third-party confidential information in a report.

## Product security principles

- No secrets in client code or repository history
- Explicit approval before external actions
- Least-privilege access for future integrations
- User-visible provenance for imported evidence
- Encryption, export, and deletion controls before cloud persistence
- Human escalation for high-stakes decisions
- Preparation, execution, and verification treated as separate states
