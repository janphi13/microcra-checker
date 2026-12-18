# CRA templates for indie developers (EU Cyber Resilience Act)

Free, copy-paste starting points for the parts of Regulation (EU) 2024/2847 that already apply.
Article 14 reporting has applied since **11 September 2026** — also for products already on the market.

**Templates & workflow only — not legal advice.**

By [MicroCRA](https://microcra.com) (Lux Bellator LLC).

## What's here (free)
- **12-question EU CRA scope checker**, two ways:
  - Web: open [`index.html`](index.html) in any browser (standalone, works offline, no sign-up, no tracking), or use the hosted version at https://microcra.com/#checker
  - CLI (Node.js, no dependencies): `node cra-check.js` (interactive), or `node cra-check.js answers.json [--json]`; `node cra-check.js --example` prints a sample answers file. Core logic: [`checker-core.js`](checker-core.js)
- [`templates/01-security-txt-and-vulnerability-policy.md`](templates/01-security-txt-and-vulnerability-policy.md) — `security.txt` (RFC 9116) + a short coordinated vulnerability disclosure policy
- [`templates/02-article14-enisa-reporting-templates.md`](templates/02-article14-enisa-reporting-templates.md) — Article 14 templates and checklist: 24h early warning / 72h notification / 14-day or 1-month final report
- [`templates/03-sbom-quickstart-guide.md`](templates/03-sbom-quickstart-guide.md) — SBOM one-liners for npm, Python, Flutter, Swift, Android/Gradle

## Am I in scope?
Run the free 12-question checker (in-browser, no sign-up, no tracking): https://microcra.com/#checker

## Want the full pack?
Paste-ready ENISA report templates, Annex I checklist, technical-file skeleton, EU declaration of conformity
template and updates until Dec 2027: €149 one-off → https://microcra.com/#offer

Corrections welcome — open an issue with the article number.

## Licence
MIT — see [LICENSE](LICENSE). Not affiliated with the European Commission or ENISA.
