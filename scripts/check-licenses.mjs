/**
 * Does every package a consumer can install actually tell them what licence it
 * is under — and does the licence text travel with it?
 *
 * This exists because the failure is silent and machine-caught. npm and every
 * SBOM or SCA scanner read the PER-PACKAGE `license` field; none of them walk
 * up to a monorepo root to find one. Five of this repo's six publishable
 * packages had no `license` field at all, so `@rata/tokens`, `@rata/css`,
 * `@rata/primitives`, `@rata/react` and `@rata/cli` would each have resolved
 * as UNLICENSED in a dependency report — while LICENSE sat in the root saying
 * MIT. A procurement scanner would have reported an unlicensed dependency
 * before any human read a line of the code.
 *
 * It also guards the part that is easy to get wrong once and never notice: the
 * repo carries Apache-2.0-derived files (see NOTICE), and Apache-2.0 section 4
 * attaches conditions to REDISTRIBUTION — the licence text has to reach the
 * recipient, the attribution notices have to be retained, and modified files
 * have to say they were modified. A package that omits LICENSE or NOTICE from
 * its `files` array discharges none of that, and publishes cleanly anyway.
 *
 * What this asserts is that the claim is consistent everywhere a consumer can
 * read it — not that the licensing position is correct. Whether MIT-with-an
 * -Apache-carve-out is the right arrangement is a question for a lawyer, and
 * this script has no opinion on it.
 */
import { readdir, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const PACKAGES = path.join(ROOT, "packages");

/** Files every publishable package must bundle, and which must match the root. */
const MUST_TRAVEL = ["LICENSE", "NOTICE"];

/** The licence every package is expected to declare. */
const EXPECTED = "MIT";

async function readJson(file) {
  return JSON.parse(await readFile(file, "utf8"));
}

/** Every workspace under packages/ that npm would publish. */
async function publishablePackages() {
  const out = [];
  for (const dir of await readdir(PACKAGES, { withFileTypes: true })) {
    if (!dir.isDirectory()) continue;
    const manifest = path.join(PACKAGES, dir.name, "package.json");
    if (!existsSync(manifest)) continue;
    const pkg = await readJson(manifest);
    if (pkg.private === true) continue;
    out.push({ dir: path.join(PACKAGES, dir.name), name: pkg.name ?? dir.name, pkg });
  }
  return out;
}

function checkPackage({ dir, name, pkg }, rootTexts) {
  const problems = [];

  if (!pkg.license) {
    problems.push(`${name}: no "license" field — publishes as UNLICENSED to every SBOM tool`);
  } else if (pkg.license !== EXPECTED) {
    problems.push(`${name}: declares "${pkg.license}", expected "${EXPECTED}"`);
  }

  const files = pkg.files ?? null;
  for (const required of MUST_TRAVEL) {
    const onDisk = path.join(dir, required);
    if (!existsSync(onDisk)) {
      problems.push(`${name}: no ${required} in the package directory — it cannot be published`);
      continue;
    }
    // `files` omitted means npm ships everything, which satisfies this.
    if (files && !files.includes(required)) {
      problems.push(`${name}: ${required} exists but is not in "files" — npm would drop it`);
    }
  }
  return problems;
}

/** A bundled copy that has drifted from the root is worse than none: it is wrong. */
async function checkCopiesMatchRoot(packages, rootTexts) {
  const problems = [];
  for (const { dir, name } of packages) {
    for (const required of MUST_TRAVEL) {
      const onDisk = path.join(dir, required);
      if (!existsSync(onDisk)) continue;
      const text = await readFile(onDisk, "utf8");
      if (text !== rootTexts[required]) {
        problems.push(
          `${name}: bundled ${required} has drifted from the root copy — ` +
            `re-run \`npm run licenses:sync\``,
        );
      }
    }
  }
  return problems;
}

/** The Apache-2.0 obligations NOTICE takes on have to be discharged somewhere. */
async function checkApacheObligations(rootTexts) {
  const problems = [];
  const notice = rootTexts.NOTICE;
  if (!/Apache License, Version 2\.0/.test(notice)) return problems;

  if (!existsSync(path.join(ROOT, "LICENSE-APACHE-2.0"))) {
    problems.push(
      "NOTICE claims Apache-2.0-derived code but LICENSE-APACHE-2.0 is missing — " +
        "section 4(a) requires the recipient to get a copy of the licence",
    );
  }
  if (!/LICENSE-APACHE-2\.0/.test(rootTexts.LICENSE)) {
    problems.push("LICENSE does not point at LICENSE-APACHE-2.0, so the carve-out is invisible");
  }

  // Every file NOTICE lists as derived must say so in its own header.
  const listed = [...notice.matchAll(/^\s{2}(packages\/\S+\.mjs)$/gm)].map((m) => m[1]);
  for (const rel of listed) {
    const file = path.join(ROOT, rel);
    if (!existsSync(file)) {
      problems.push(`NOTICE lists ${rel}, which does not exist`);
      continue;
    }
    const head = (await readFile(file, "utf8")).slice(0, 2000);
    if (!/ported from|Ported from|SPDX-License-Identifier/.test(head)) {
      problems.push(`${rel}: listed in NOTICE as derived but its header does not say so`);
    }
  }
  return problems;
}

async function main() {
  const rootTexts = {};
  for (const required of MUST_TRAVEL) {
    rootTexts[required] = await readFile(path.join(ROOT, required), "utf8");
  }
  rootTexts.LICENSE_FULL = rootTexts.LICENSE;

  const packages = await publishablePackages();
  const problems = [];
  for (const entry of packages) problems.push(...checkPackage(entry, rootTexts));
  problems.push(...(await checkCopiesMatchRoot(packages, rootTexts)));
  problems.push(...(await checkApacheObligations(rootTexts)));

  if (problems.length > 0) {
    console.error("✖ licensing is not consistent across publishable packages:\n");
    for (const problem of problems) console.error(`  ${problem}`);
    console.error(
      `\n${problems.length} problem(s). A consumer reads the per-package field, ` +
        "not the repo root.",
    );
    process.exitCode = 1;
    return;
  }

  console.log(
    `every publishable package declares ${EXPECTED} and carries ${MUST_TRAVEL.join(" + ")}: ` +
      `${packages.length} package(s).`,
  );
}

/**
 * The first version of this script passed against a package with no `license`
 * field, because it read the ROOT manifest once instead of each package's. A
 * checker that cannot fail on the bug it was written for is not a checker.
 */
function selfTest() {
  console.log("check-licenses self-test\n");

  const rootTexts = { LICENSE: "MIT ... LICENSE-APACHE-2.0", NOTICE: "Apache License, Version 2.0" };
  const cases = [
    {
      name: "a package with no license field is caught",
      run: () => checkPackage({ dir: "/nope", name: "@x/a", pkg: {} }, rootTexts),
      ok: (p) => p.some((m) => m.includes("UNLICENSED")),
    },
    {
      name: "a package declaring the wrong licence is caught",
      run: () => checkPackage({ dir: "/nope", name: "@x/b", pkg: { license: "GPL-3.0" } }, rootTexts),
      ok: (p) => p.some((m) => m.includes('declares "GPL-3.0"')),
    },
    {
      name: "LICENSE present on disk but missing from files is caught",
      run: () =>
        checkPackage(
          { dir: ROOT, name: "@x/c", pkg: { license: "MIT", files: ["dist"] } },
          rootTexts,
        ),
      ok: (p) => p.some((m) => m.includes('not in "files"')),
    },
    {
      name: "a correct package produces no problems",
      run: () =>
        checkPackage(
          { dir: ROOT, name: "@x/d", pkg: { license: "MIT", files: ["dist", "LICENSE", "NOTICE"] } },
          rootTexts,
        ),
      ok: (p) => p.length === 0,
    },
  ];

  let failed = 0;
  for (const { name, run, ok } of cases) {
    let pass = false;
    let got;
    try {
      got = run();
      pass = ok(got);
    } catch (error) {
      got = `threw ${error.message}`;
    }
    console.log(`  ${pass ? "✓" : "✖"} ${name}`);
    if (!pass) {
      console.log(`      got ${JSON.stringify(got)}`);
      failed++;
    }
  }
  if (failed > 0) {
    console.error(`\n✖ the licence checker cannot catch its own bugs: ${failed} case(s) wrong`);
    process.exitCode = 1;
    return;
  }
  console.log(`\nthe licence checker catches what it is for: ${cases.length} cases.`);
}

if (process.argv.includes("--self-test")) selfTest();
else await main();
