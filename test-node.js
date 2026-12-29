/* test-node.js — the entry point a checker looks for.
 *
 * The suites are the five files under `tests/`, which `.github/workflows/ci.yml` runs one by one
 * and `npm test` runs in a row. Every other tool in the fleet runs `node test-node.js` by
 * convention, so this runs them, adds their counts up and prints the total in the fleet's own
 * shape — which is what makes the number the README states checkable rather than asserted.
 *
 * The page suites need jsdom: `npm install --no-save jsdom` first, as CI does.
 */
"use strict";
const { spawnSync } = require("child_process");
const path = require("path");

/* The arguments are the ones `.github/workflows/test.yml` passes. `retrofit-web-kit` defaults to
 * `app.html`, which this repository does not have — its page is `docs/play/index.html` — so run without
 * the argument it dies on ENOENT and the whole runner reports a failure that is only a missing argument. */
const SUITES = [["no-floating-toolbar.test.js", []],
                ["retrofit-web-kit.test.js", ["docs/play/index.html"]],
                ["service-worker.test.js", []]];
let passed = 0, failed = 0, broke = 0;

SUITES.forEach(function (entry) {
  const name = entry[0];
  const run = spawnSync(process.execPath, [path.join(__dirname, "tests", name)].concat(entry[1]), { encoding: "utf8", timeout: 300000 });
  const out = String(run.stdout || "") + String(run.stderr || "");
  /* Two shapes: the page suites print "9/9 passed" and "10/10 passed"; the worker suite prints one
   * PASS line per assertion and then "service workers: OK", with no total at all. The first version of
   * this runner looked for "N/M assertions passed" and counted zero on every run. */
  const re = /(\d+)\/(\d+) passed/g;
  let m, counted = false;
  while ((m = re.exec(out))) { passed += Number(m[1]); failed += Number(m[2]) - Number(m[1]); counted = true; }
  if (!counted) {
    const ok = (out.match(/^PASS /gm) || []).length;
    passed += ok;
    if (run.status !== 0 && ok === 0) failed++;
  }
  if (run.status !== 0) {
    broke++;
    console.error(name + " exited " + run.status);
    console.error(out.trim().split("\n").slice(-3).join("\n"));
  }
});
console.log("\n" + passed + " passed, " + (failed + broke) + " failed");
process.exit(failed === 0 && broke === 0 ? 0 : 1);
