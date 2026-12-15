/**
 * Copy the root LICENSE and NOTICE into every publishable package.
 *
 * npm resolves `files` relative to the package directory, so a monorepo root
 * licence never reaches a consumer. Each package needs its own copy, and a
 * copy that drifts is worse than no copy — `check-licenses.mjs` fails the
 * build when one does, and this is how you fix it.
 */
import { readdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const PACKAGES = path.join(ROOT, "packages");
const FILES = ["LICENSE", "NOTICE"];

const texts = {};
for (const name of FILES) texts[name] = await readFile(path.join(ROOT, name), "utf8");

let written = 0;
for (const dir of await readdir(PACKAGES, { withFileTypes: true })) {
  if (!dir.isDirectory()) continue;
  const manifest = path.join(PACKAGES, dir.name, "package.json");
  if (!existsSync(manifest)) continue;
  if (JSON.parse(await readFile(manifest, "utf8")).private === true) continue;
  for (const name of FILES) {
    await writeFile(path.join(PACKAGES, dir.name, name), texts[name]);
    written++;
  }
}
console.log(`synced ${FILES.join(" + ")} into ${written / FILES.length} package(s).`);
