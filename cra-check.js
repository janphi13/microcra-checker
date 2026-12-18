#!/usr/bin/env node
// MicroCRA — EU Cyber Resilience Act 12-question scope checker (CLI). MIT licence.
// Templates & workflow only — not legal advice.
//
// Usage:
//   node cra-check.js                 interactive questionnaire
//   node cra-check.js answers.json    evaluate answers from a JSON file
//   node cra-check.js --example       print an example answers file
//   node cra-check.js answers.json --json   machine-readable output
"use strict";
const fs = require("fs");
const readline = require("readline");
const { evaluate, resultCategory } = require("./checker-core.js");

const QUESTIONS = [
  ["market", "Do you make your product available to users in the EU?", ["yes", "no", "unsure"]],
  ["commercial", "Is it supplied in the course of a commercial activity?", ["yes", "no"]],
  ["type", "What best describes the product?", ["mobile", "desktop", "device", "component", "saas", "website"]],
  ["connection", "Can it connect, directly or indirectly, to a device or network?", ["yes", "no"]],
  ["backend", "Do you run a backend/cloud service your app or device needs for one of its functions?", ["yes", "no"]],
  ["oss", "Is the product free and open-source software?", ["notoss", "ossmonetised", "ossfree"]],
  ["sector", "Covered by another EU regime (medical, vehicle, aviation, marine, defence)?", ["none", "medical", "vehicle", "aviation", "marine", "defence"]],
  ["critical", "Core function in the Annex IV 'critical' categories?", ["no", "yes"]],
  ["class2", "Core function in the Annex III 'Important — Class II' categories?", ["no", "yes"]],
  ["class1", "Core function in the Annex III 'Important — Class I' categories?", ["no", "yes"]],
  ["onmarket", "Is the product (or an earlier version) already on the EU market?", ["yes", "no"]],
  ["size", "Company size: micro/small, or medium/larger?", ["micro", "larger"]],
];

const EXAMPLE = { market: "yes", commercial: "yes", type: "mobile", connection: "yes", backend: "yes", oss: "notoss", sector: "none", critical: "no", class2: "no", class1: "no", onmarket: "yes", size: "micro" };

function printResult(a, json) {
  const r = evaluate(a);
  const blocking = r.inScope !== "no" && r.missing.length > 0;
  if (json) {
    console.log(JSON.stringify(Object.assign({}, r, { resultCategory: blocking ? null : resultCategory(a, r), incomplete: blocking }), null, 2));
    return blocking ? 2 : 0;
  }
  if (blocking) {
    console.error("Missing answers: " + r.missing.join(", "));
    return 2;
  }
  console.log("\nMicroCRA — EU CRA scope result");
  console.log("Templates & workflow only — not legal advice.\n");
  console.log("=> " + r.verdict);
  if (r.tags.length) console.log("   [" + r.tags.join("] [") + "]");
  if (r.category) { console.log("\nCategory: " + r.category); console.log("Conformity route: " + r.route); }
  console.log("\nWhat this means:");
  r.points.forEach((p) => console.log(" - " + p));
  console.log("\nResult category: " + resultCategory(a, r));
  console.log("\nFull pack and web version: https://microcra.com/#checker");
  return 0;
}

function validate(a) {
  const errs = [];
  for (const [k, , opts] of QUESTIONS) {
    if (a[k] !== undefined && a[k] !== "" && !opts.includes(a[k])) errs.push(k + "=" + JSON.stringify(a[k]) + " (allowed: " + opts.join("|") + ")");
  }
  for (const k of Object.keys(a)) if (!QUESTIONS.some(([q]) => q === k)) errs.push("unknown key " + k);
  return errs;
}

async function interactive() {
  // Works both on a terminal and with piped input (lines are queued so none are lost).
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: !!process.stdin.isTTY });
  const queue = []; const waiters = []; let closed = false;
  rl.on("line", (l) => { if (waiters.length) waiters.shift()(l); else queue.push(l); });
  rl.on("close", () => { closed = true; while (waiters.length) waiters.shift()(""); });
  const nextLine = () => new Promise((res) => { if (queue.length) res(queue.shift()); else if (closed) res(""); else waiters.push(res); });
  const ask = (q) => { process.stdout.write(q); return nextLine(); };
  const a = {};
  console.log("MicroCRA — EU Cyber Resilience Act scope checker (12 questions)");
  console.log("Templates & workflow only — not legal advice. Nothing is sent anywhere.\n");
  for (let i = 0; i < QUESTIONS.length; i++) {
    const [k, text, opts] = QUESTIONS[i];
    for (;;) {
      const ans = (await ask((i + 1) + ". " + text + "\n   (" + opts.map((o, j) => (j + 1) + "=" + o).join(", ") + ") > ")).trim().toLowerCase();
      const n = parseInt(ans, 10);
      if (opts.includes(ans)) { a[k] = ans; break; }
      if (n >= 1 && n <= opts.length) { a[k] = opts[n - 1]; break; }
      if (ans === "") { a[k] = ""; break; }
      console.log("   Please answer with a number or one of: " + opts.join(", "));
    }
  }
  rl.close();
  return a;
}

(async () => {
  const args = process.argv.slice(2);
  const json = args.includes("--json");
  if (args.includes("--help") || args.includes("-h")) {
    console.log("Usage: node cra-check.js [answers.json] [--json] | --example");
    return;
  }
  if (args.includes("--example")) { console.log(JSON.stringify(EXAMPLE, null, 2)); return; }
  const file = args.find((x) => !x.startsWith("--"));
  let a;
  if (file) {
    try { a = JSON.parse(fs.readFileSync(file, "utf8")); } catch (e) { console.error("Cannot read answers file: " + e.message); process.exit(1); }
  } else {
    a = await interactive();
  }
  const errs = validate(a);
  if (errs.length) { console.error("Invalid answers:\n - " + errs.join("\n - ")); process.exit(1); }
  process.exit(printResult(a, json));
})();
