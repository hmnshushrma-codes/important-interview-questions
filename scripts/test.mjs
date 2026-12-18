// Runs question tests with Node's built-in runner.
//   node scripts/test.mjs            all questions
//   node scripts/test.mjs 08 15      selected questions
//   node scripts/test.mjs --answers  run tests against answers/ instead of your code
import { spawnSync } from "node:child_process";
import { readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const [major, minor] = process.versions.node.split(".").map(Number);
if (major < 22 || (major === 22 && minor < 6)) {
  console.error(`Node ${process.versions.node} is too old. Install Node 22.6 or newer (22.18+ recommended).`);
  process.exit(1);
}

const args = process.argv.slice(2);
const useAnswers = args.includes("--answers");
const ids = args.filter((a) => !a.startsWith("--")).map((a) => a.padStart(2, "0"));

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "questions");
let dirs = readdirSync(root).filter((d) => /^\d\d-/.test(d)).sort();
if (ids.length) dirs = dirs.filter((d) => ids.includes(d.slice(0, 2)));
if (dirs.length === 0) {
  console.error(`No question matches: ${ids.join(", ")}`);
  process.exit(1);
}

const flags = ["--disable-warning=ExperimentalWarning"];
if (!process.features?.typescript) flags.push("--experimental-strip-types");

const files = dirs.map((d) => join(root, d, "solution.test.ts"));
const result = spawnSync(process.execPath, [...flags, "--test", ...files], {
  stdio: "inherit",
  env: { ...process.env, ...(useAnswers ? { ANSWERS: "1" } : {}) },
});
process.exit(result.status ?? 1);
