# 03 — SBOM quickstart (CycloneDX / SPDX) for indie developers
> **Templates & workflow only — not legal advice.** Based on the published text of Regulation (EU) 2024/2847 (Cyber Resilience Act). Adapt to your product and get legal review where needed. © Lux Bellator LLC (MicroCRA).

**Why:** CRA Annex I Part II point 1: identify and document vulnerabilities and components, *including by drawing up a software bill of materials in a commonly used and machine-readable format covering at the very least the top-level dependencies*. CycloneDX (JSON) and SPDX (JSON) are the two common formats. You do **not** have to publish the SBOM (Annex II lets you state where users can get it, if you choose to make it available), but you must have it in your technical documentation.

Tool versions checked 13 Dec 2026: @cyclonedx/cyclonedx-npm 7.0.1 · @cyclonedx/cdxgen 12.9.3 · cyclonedx-bom (Python) 9.0.2 · CycloneDX Gradle plugin org.cyclonedx.bom 3.6.1. Commands below are standard usage; always check `--help` for your installed version.

Golden rules
1. Generate the SBOM **in CI for every release build**, from the lockfile, and store it next to the release artefact (e.g. `sbom/<product>-<version>.cdx.json`).
2. Name the file with product + version; keep old ones (you need them when a vulnerability hits an old version — Art. 69(3)).
3. Validate it, then scan it for known vulnerabilities (see "Scan" at the end).

---
## 1. JavaScript / TypeScript (npm)
```bash
# Option A — built into npm v10+ (no install):
npm sbom --sbom-format cyclonedx --omit dev > sbom.cdx.json
npm sbom --sbom-format spdx      --omit dev > sbom.spdx.json

# Option B — official CycloneDX tool:
npx @cyclonedx/cyclonedx-npm --omit dev --output-format JSON --output-file sbom.cdx.json
```
Needs a `package-lock.json` (run `npm ci` first). pnpm/yarn: use cdxgen (section 6).

## 2. Python (pip)
```bash
pip install cyclonedx-bom          # provides the "cyclonedx-py" command
# From the active virtualenv (most accurate):
cyclonedx-py environment --output-format JSON --output-file sbom.cdx.json
# From requirements.txt (pinned versions!):
cyclonedx-py requirements requirements.txt --output-file sbom.cdx.json
# Poetry / Pipenv projects:
cyclonedx-py poetry  --output-file sbom.cdx.json
cyclonedx-py pipenv  --output-file sbom.cdx.json
```

## 3. Flutter / Dart
No official CycloneDX plugin from the Dart team; use cdxgen, which reads `pubspec.lock`:
```bash
flutter pub get
npx @cyclonedx/cdxgen -t dart -o sbom.cdx.json .
```
For the native layers also generate: Android (section 5) and iOS (section 4), then keep all three or merge them (`cyclonedx merge` from cyclonedx-cli).

## 4. Swift / iOS
```bash
# Swift Package Manager (reads Package.resolved):
npx @cyclonedx/cdxgen -t swift -o sbom.cdx.json .
# CocoaPods projects (reads Podfile.lock):
npx @cyclonedx/cdxgen -t cocoa -o sbom-pods.cdx.json .
# Alternative scanner for any directory (SPDX or CycloneDX):
syft dir:. -o cyclonedx-json=sbom.cdx.json -o spdx-json=sbom.spdx.json
```
Tip: commit `Package.resolved` so CI builds and SBOMs are reproducible.

## 5. Android / Gradle (Kotlin or Java)
Add the CycloneDX Gradle plugin to the app module:
```kotlin
// app/build.gradle.kts
plugins {
    id("com.android.application")
    id("org.cyclonedx.bom") version "3.6.1"
}
```
```bash
./gradlew cyclonedxBom
# Output: build/reports/ (bom.json / bom.xml — exact path and task options depend on plugin version, see ./gradlew help --task cyclonedxBom)
```
Limit to what ships in the APK/AAB (release runtime classpath) — configure the plugin's included configurations to `releaseRuntimeClasspath` per its README. Alternative without changing the build: `npx @cyclonedx/cdxgen -t gradle -o sbom.cdx.json .`

## 6. Any stack / monorepo — one tool
```bash
npx @cyclonedx/cdxgen -r -o sbom.cdx.json .     # -r = recurse all supported ecosystems
```
Firmware / containers: `syft <image-or-dir> -o cyclonedx-json` (Syft by Anchore).

---
## Validate & scan (free tools)
```bash
# Validate schema (CycloneDX CLI):
cyclonedx validate --input-file sbom.cdx.json
# Scan the SBOM for known vulnerabilities (OSV database):
osv-scanner scan --sbom=sbom.cdx.json          # older versions: osv-scanner --sbom=sbom.cdx.json
# or with Grype:
grype sbom:sbom.cdx.json
```
Flag anything listed in **CISA KEV** or the **EU KEV** (known exploited) — that is the "actively exploited" signal that can trigger the 24-hour Article 14 clock (see file 02).

## Minimal GitHub Actions job (npm example)
```yaml
name: sbom
on: { release: { types: [published] } }
jobs:
  sbom:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22 }
      - run: npm ci
      - run: npx @cyclonedx/cyclonedx-npm --omit dev --output-file sbom.cdx.json
      - uses: actions/upload-artifact@v4
        with: { name: sbom-${{ github.ref_name }}, path: sbom.cdx.json }
```

## What to record in your technical documentation
- Format + spec version (e.g. CycloneDX 1.6 JSON), tool + version, date, product version
- Coverage statement: "top-level and transitive dependencies of the release build" (minimum required: top-level)
- Where it is stored and how users can request it (Annex II, if you choose to make it available)
