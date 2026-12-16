/**
 * Does this Node satisfy what the repo declares — and if not, does the person
 * find out in a sentence rather than in a stack trace?
 *
 * package.json declares `engines.node`, but nothing enforced it. npm does not
 * fail on an engine mismatch unless `engine-strict` is set, so `npm ci`
 * succeeded on any Node and the build then died several steps later with:
 *
 *   TypeError: The "paths[0]" argument must be of type string.
 *                                            Received undefined
 *
 * That is `import.meta.dirname` — added in Node 20.11 — being undefined and
 * reaching path.resolve(). Five scripts in this repo use it. Nothing in the
 * error names Node, so the reader's next move is to debug a path bug that
 * does not exist.
 *
 * This matters more than a normal developer-experience nicety: a design
 * system offered as a public standard is installed by people who did not
 * choose its toolchain and cannot be assumed to be on a current runtime. The
 * first thing it does on their machine should not be to lie about what is
 * wrong.
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Deliberately NOT import.meta.dirname: this file has to run on the very
// versions where that is undefined, or it cannot report the problem.
const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(here, "..");

/** `>=22` / `>=20.11.0` / `^22` → the minimum as [major, minor, patch]. */
export function parseMinimum(range) {
  const match = /(\d+)(?:\.(\d+))?(?:\.(\d+))?/.exec(String(range ?? ""));
  if (!match) return null;
  return [Number(match[1]), Number(match[2] ?? 0), Number(match[3] ?? 0)];
}

/** Compares [major, minor, patch] tuples. */
export function satisfies(current, minimum) {
  for (let i = 0; i < 3; i++) {
    if (current[i] > minimum[i]) return true;
    if (current[i] < minimum[i]) return false;
  }
  return true;
}

export function currentVersion(versionString = process.version) {
  return parseMinimum(versionString) ?? [0, 0, 0];
}

async function main() {
  const pkg = JSON.parse(await readFile(path.join(ROOT, "package.json"), "utf8"));
  const declared = pkg.engines?.node;
  if (!declared) {
    console.error("✖ package.json declares no engines.node, so nothing can be checked.");
    process.exitCode = 1;
    return;
  }

  const minimum = parseMinimum(declared);
  const current = currentVersion();

  if (!minimum || satisfies(current, minimum)) {
    console.log(`node ${process.version} satisfies ${declared}.`);
    return;
  }

  console.error(
    [
      "",
      `✖ This repository needs Node ${declared}. You are on ${process.version}.`,
      "",
      "  Without it the build fails later with a confusing error about a path",
      '  argument being undefined — that is `import.meta.dirname`, which Node',
      "  added in 20.11 and which five of this repo's scripts rely on.",
      "",
      "  Install Node 22 or newer and run the build again. With nvm:",
      "",
      "      nvm install 22 && nvm use 22",
      "",
    ].join("\n"),
  );
  process.exitCode = 1;
}

/**
 * The first version of this compared version strings with `<`, so "9.0.0"
 * came out newer than "22.0.0" and the check passed on exactly the versions
 * it existed to reject.
 */
function selfTest() {
  console.log("check-node self-test\n");
  const cases = [
    { name: "22.23.5 satisfies >=22", run: () => satisfies(currentVersion("v22.23.5"), parseMinimum(">=22")), ok: (r) => r === true },
    { name: "20.11.0 does not satisfy >=22", run: () => satisfies(currentVersion("v20.11.0"), parseMinimum(">=22")), ok: (r) => r === false },
    { name: "string compare trap: 9.0.0 does not satisfy >=22", run: () => satisfies(currentVersion("v9.0.0"), parseMinimum(">=22")), ok: (r) => r === false },
    { name: "20.11.0 satisfies >=20.11.0", run: () => satisfies(currentVersion("v20.11.0"), parseMinimum(">=20.11.0")), ok: (r) => r === true },
    { name: "20.10.0 does not satisfy >=20.11.0", run: () => satisfies(currentVersion("v20.10.0"), parseMinimum(">=20.11.0")), ok: (r) => r === false },
    { name: "exact equality satisfies", run: () => satisfies(currentVersion("v22.0.0"), parseMinimum(">=22.0.0")), ok: (r) => r === true },
  ];
  let failed = 0;
  for (const { name, run, ok } of cases) {
    let pass = false, got;
    try { got = run(); pass = ok(got); } catch (error) { got = `threw ${error.message}`; }
    console.log(`  ${pass ? "✓" : "✖"} ${name}`);
    if (!pass) { console.log(`      got ${JSON.stringify(got)}`); failed++; }
  }
  if (failed > 0) {
    console.error(`\n✖ the node check cannot catch its own bugs: ${failed} case(s) wrong`);
    process.exitCode = 1;
    return;
  }
  console.log(`\nthe node check compares versions numerically: ${cases.length} cases.`);
}

if (process.argv.includes("--self-test")) selfTest();
else await main();
