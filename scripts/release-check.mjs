import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const packages = ["core", "react", "native", "cli"];
const failures = [];

for (const name of packages) {
  const path = join(root, "packages", name, "package.json");
  const manifest = JSON.parse(readFileSync(path, "utf8"));
  if (!manifest.version) failures.push(`${name}: missing version`);
  if (manifest.publishConfig?.access !== "public") failures.push(`${name}: publishConfig.access must be public`);
  if (!Array.isArray(manifest.files) || manifest.files.length === 0) failures.push(`${name}: files allowlist is missing`);
}

const changesets = readdirSync(join(root, ".changeset")).filter((file) => file.endsWith(".md"));
if (changesets.length === 0) failures.push("no changeset found");
if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log(`release metadata ok: ${packages.length} packages, ${changesets.length} changeset(s)`);
console.log("npm publication remains manual and requires explicit authorization");
