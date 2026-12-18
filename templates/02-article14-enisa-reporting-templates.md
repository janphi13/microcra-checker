# 02 — Article 14 reporting templates (ENISA Single Reporting Platform)
> **Templates & workflow only — not legal advice.** Based on the published text of Regulation (EU) 2024/2847 (Cyber Resilience Act). Adapt to your product and get legal review where needed. © Lux Bellator LLC (MicroCRA).

**Applies since 11 September 2026** (Art. 71(2)) to every in-scope product, **including products placed on the market before 11 December 2027** (Art. 69(3)). ENISA launched the Single Reporting Platform (SRP) on 11 Sep 2026 (https://www.enisa.europa.eu/news/the-cra-single-reporting-platform-is-launched).

**Where to file:** via the SRP, using the electronic notification end-point of the **CSIRT designated as coordinator** of the Member State of your *main establishment* in the EU; it is simultaneously accessible to ENISA (Art. 14(1), 14(7), Art. 16).
**No EU establishment?** Use the CSIRT of the Member State, in this order (Art. 14(7)): (a) where your authorised representative for most of your products is established; (b) where the importer placing most of your products is; (c) where the distributor making most of your products available is; (d) where most of your users are. Under (d) you may keep reporting later cases to the same CSIRT.

> The SRP's own web form fields are authoritative. These templates collect the information Article 14 requires so you can paste it in quickly. The Commission may specify formats by implementing act (Art. 14(10)); check the SRP for updates.

---
## Which track am I on?
| Trigger | Track | Legal basis |
|---|---|---|
| You become aware of an **actively exploited vulnerability** in your product | **Track V** (vulnerability) | Art. 14(1)–(2) |
| You become aware of a **severe incident having an impact on the security** of your product | **Track I** (incident) | Art. 14(3)–(5) |

An incident is **severe** if it (a) negatively affects, or can affect, the product's ability to protect the availability, authenticity, integrity or confidentiality of sensitive or important data or functions; or (b) has led, or can lead, to malicious code being introduced or executed in the product or in a user's network and information systems (Art. 14(5)).

## Timeline checklist (clock starts at T0 = the moment you became aware)
| Due | Track V — actively exploited vulnerability | Track I — severe incident |
|---|---|---|
| **T0** | Log time of awareness, who, how. Open case. | Same |
| **≤ 24 h** | ☐ **Early warning** (Art. 14(2)(a)) | ☐ **Early warning** (Art. 14(4)(a)) — incl. whether suspected unlawful/malicious |
| **≤ 72 h** | ☐ **Vulnerability notification** (Art. 14(2)(b)) | ☐ **Incident notification** (Art. 14(4)(b)) |
| On request | ☐ Intermediate report if the CSIRT asks (Art. 14(6)) | Same |
| **≤ 14 days after a corrective or mitigating measure is available** | ☐ **Final report** (Art. 14(2)(c)) | — |
| **≤ 1 month after the 72 h incident notification** | — | ☐ **Final report** (Art. 14(4)(c)) |
| ASAP after awareness | ☐ **Inform impacted users** (and where appropriate all users) + mitigations, where appropriate machine-readable (Art. 14(8)) | Same |

Micro/small enterprises: no administrative fine for missing the 24-hour early-warning deadline (Art. 64(10)(a)). **The obligation still applies — file anyway.**
Max fines for Art. 14 breaches otherwise: up to €15 million or 2.5% of worldwide annual turnover, whichever is higher (Art. 64(2)).

---
## Template 1 — 24-hour EARLY WARNING
```text
CRA ARTICLE 14 — EARLY WARNING              [ ] Vulnerability (14(2)(a))  [ ] Severe incident (14(4)(a))
Case ID:                     {{MCR-2026-001}}
Submitted (UTC):             {{2026-12-13T16:40Z}}
Became aware (UTC):          {{2026-12-12T18:05Z}}   (must be < 24 h before submission)
Manufacturer:                {{Legal name}}, {{address}}, {{country}}
Contact for this case:       {{name, role, email, phone}}
Main EU establishment / CSIRT basis (Art. 14(7)): {{Member State + reason, or point (a)-(d)}}
Product(s):                  {{name}}  Versions: {{x.y–x.z}}  Type: {{mobile app / firmware / device / desktop}}
Member States where product is made available (where known): {{e.g. ES, PT, DE, NL, BE, FR / "all EU via app stores"}}
Short description:           {{1–3 sentences, e.g. "Remote code execution in BLE pairing; exploitation observed in the wild."}}
INCIDENT ONLY – suspected unlawful or malicious act?   [ ] Yes  [ ] No  [ ] Unknown yet
Initial sensitivity of this information (TLP or own wording): {{e.g. TLP:AMBER — CVD ongoing}}
Request to delay dissemination (Art. 16(2))?  [ ] No  [ ] Yes — reason: {{}}
Next update expected:        72-hour notification by {{T0+72h UTC}}
```

## Template 2 — 72-hour NOTIFICATION
```text
CRA ARTICLE 14 — 72-HOUR NOTIFICATION       [ ] Vulnerability (14(2)(b))  [ ] Incident (14(4)(b))
Case ID / early-warning reference: {{MCR-2026-001 / SRP ref}}
Submitted (UTC): {{}}            Became aware (UTC): {{}}

1. Product concerned (general information)
   Name / versions / build IDs / SBOM reference: {{}}
   Components affected (purl / CPE if known):    {{pkg:npm/foo@1.2.3}}
   CVE / EUVD / GHSA ID (if assigned):           {{}}

2a. VULNERABILITY — general nature of the exploit and the vulnerability
   Vulnerability class (CWE):     {{CWE-787}}
   Attack vector & preconditions: {{}}
   Evidence of active exploitation (source, date): {{e.g. CISA KEV / EU KEV listing, customer report, logs}}
2b. INCIDENT — nature of the incident and initial assessment
   What happened / systems affected: {{}}
   Initial assessment (scope, data, users affected): {{}}

3. Corrective or mitigating measures TAKEN by us:     {{e.g. hotfix 2.4.1 released 13 Dec; server-side block}}
4. Corrective or mitigating measures USERS can take:  {{update to 2.4.1; disable feature X; rotate keys}}
5. Sensitivity of the notified information:           {{TLP / wording}}
6. Users informed (Art. 14(8))?  [ ] Yes, on {{date}} via {{channel}}  [ ] Planned {{date}}
7. Next step: final report due {{date}} (V: ≤14 days after fix available · I: ≤1 month after this notification)
```

## Template 3a — FINAL REPORT, vulnerability (≤ 14 days after a corrective or mitigating measure is available)
```text
CRA ARTICLE 14(2)(c) — FINAL REPORT (ACTIVELY EXPLOITED VULNERABILITY)
Case ID / SRP references: {{}}
Corrective/mitigating measure available since (UTC): {{}}   → due by {{+14 days}}
(i)  Description of the vulnerability, incl. severity and impact:
     {{description}}  Severity: {{CVSS v3.1/v4.0 vector + score}}  Impact: {{}}
(ii) Information on any malicious actor that exploited / is exploiting it (where available):
     {{threat actor, IOCs, campaign references — or "none known"}}
(iii) Security update or other corrective measures made available:
     Fixed versions: {{}}  Release date: {{}}  Distribution: {{auto-update / store / OTA}}
     Advisory URL: {{}}   CSAF / machine-readable advisory: {{URL}}
Root cause & prevention steps (optional): {{}}
```

## Template 3b — FINAL REPORT, severe incident (≤ 1 month after the 72-hour incident notification)
```text
CRA ARTICLE 14(4)(c) — FINAL REPORT (SEVERE INCIDENT)
Case ID / SRP references: {{}}     Incident notification submitted (UTC): {{}} → due by {{+1 month}}
(i)   Detailed description of the incident, incl. severity and impact: {{}}
(ii)  Type of threat or root cause likely to have triggered it:         {{}}
(iii) Applied and ongoing mitigation measures:                          {{}}
Lessons learned / changes to process (optional):                        {{}}
```

## Template 4 — Notice to impacted users (Art. 14(8))
```text
Subject: Security update for {{Product}} — action {{required / recommended}}
We have learned of a security issue in {{Product}} versions {{x–y}} that {{is being actively exploited / may affect the security of your data}}.
What it means for you: {{plain-language impact}}
What to do now: {{update to version N via ...; or temporary workaround}}
What we have done: {{fix released on DATE; server-side protections}}
More information: {{advisory URL}} · Questions: {{security@yourdomain}}
```
Tip: also publish the advisory in a structured machine-readable format (e.g. CSAF 2.0 JSON) — Art. 14(8) asks for this "where appropriate".

---
## Case log (keep for market surveillance)
| Case | T0 aware (UTC) | 24h filed | 72h filed | Fix available | Final filed | Users informed | SRP refs | Owner |
|---|---|---|---|---|---|---|---|---|
| {{}} | | | | | | | | |
