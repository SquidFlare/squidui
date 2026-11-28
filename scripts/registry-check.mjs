import { existsSync, readFileSync } from "node:fs";
import { join, relative, isAbsolute } from "node:path";

const root = process.cwd();
const registryRoot = join(root, "packages", "cli", "registry");
const manifest = JSON.parse(readFileSync(join(registryRoot, "manifest.json"), "utf8"));
const failures = [];

for (const [name, entry] of Object.entries(manifest)) {
  if (!entry || typeof entry !== "object" || typeof entry.file !== "string") {
    failures.push(`${name}: invalid registry entry`);
    continue;
  }
  const path = join(registryRoot, entry.file);
  const rel = relative(registryRoot, path);
  if (isAbsolute(rel) || rel === ".." || rel.startsWith(`..${process.platform === "win32" ? "\\" : "/"}`)) failures.push(`${name}: file escapes registry root`);
  if (!entry.file.endsWith(".tsx")) failures.push(`${name}: source must be TSX`);
  if (!existsSync(path)) failures.push(`${name}: source missing (${entry.file})`);
}

if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log(`registry ok: ${Object.keys(manifest).length} component source(s)`);
