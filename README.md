# EU Cyber Resilience Act (CRA) scope checker & templates for indie developers

**→ Run the free 12-question checker online: [microcra.com/#checker](https://microcra.com/#checker)**
No sign-up, no cookies, runs in your browser.

Free, copy-paste starting points for the parts of Regulation (EU) 2024/2847 (Cyber Resilience Act) that already apply.
Article 14 reporting of actively exploited vulnerabilities and severe incidents has applied since **11 September 2026**, also for products already on the market (Art. 69(3)). The other CRA obligations apply from **11 December 2027** (Art. 71(2)).

> **Templates & workflow only — not legal advice.**

By [MicroCRA](https://microcra.com) (Lux Bellator LLC). MicroCRA is self-serve software: a free scope checker, a document generator with CRA templates, and a hosted Reporting Desk for Article 14 deadlines.

## What's here (free)

- **12-question EU CRA scope checker**, three ways:
  - Online: **[https://microcra.com/#checker](https://microcra.com/#checker)**
  - Offline: open [`index.html`](index.html) in any browser (standalone, works from disk, no sign-up, no tracking)
  - CLI (Node.js, no dependencies): `node cra-check.js` (interactive), or `node cra-check.js answers.json [--json]`; `node cra-check.js --example` prints a sample answers file. Core logic: [`checker-core.js`](checker-core.js)
- [`templates/01-security-txt-and-vulnerability-policy.md`](templates/01-security-txt-and-vulnerability-policy.md) — `security.txt` (RFC 9116) + a short coordinated vulnerability disclosure policy
- [`templates/02-article14-enisa-reporting-templates.md`](templates/02-article14-enisa-reporting-templates.md) — Article 14 templates and checklist: 24h early warning / 72h notification / 14-day or 1-month final report
- [`templates/03-sbom-quickstart-guide.md`](templates/03-sbom-quickstart-guide.md) — SBOM one-liners for npm, Python, Flutter, Swift, Android/Gradle

## Am I in scope of the CRA?

Run the free 12-question checker (in-browser, no sign-up, no tracking): **[https://microcra.com/#checker](https://microcra.com/#checker)**

It covers EU market availability, commercial activity, product type, remote data processing / backend (Art. 3(2)), the open-source carve-out (Recitals 15–18), sector exclusions (Art. 2) and the Annex III / Annex IV product classes.

## Free guides

- [EU Cyber Resilience Act for mobile apps](https://microcra.com/cra-mobile-apps)
- [CRA 24-hour ENISA early-warning template](https://microcra.com/cra-24-hour-early-warning-template)
- [CRA SBOM for indie developers](https://microcra.com/cra-sbom-indie-developers)

## Key dates

| Date | What |
|---|---|
| 11 Sep 2026 | Article 14 reporting applies (Art. 71(2)), including products already on the market (Art. 69(3)) |
| 24h · 72h · 14 days / 1 month | Early warning, notification, final report (Art. 14(2), 14(4)) |
| 11 Dec 2027 | All CRA obligations apply (Art. 71(2)) |

## Want the full pack?

The €149 one-off Starter Pack is a software licence: document generator tools plus paste-ready ENISA report templates, Annex I checklist, technical-file skeleton, EU declaration of conformity template and updates until Dec 2027 → [microcra.com/#offer](https://microcra.com/#offer)

Corrections welcome — open an issue with the article number.

## Licence

MIT — see [LICENSE](LICENSE). Not affiliated with the European Commission or ENISA.

**Templates & workflow only — not legal advice.**
