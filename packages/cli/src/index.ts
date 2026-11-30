#!/usr/bin/env node
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative, resolve, isAbsolute } from "node:path";
import { fileURLToPath } from "node:url";

type RegistryEntry = { file: string; platform: string; version: number };
type SquidUIConfig = { componentDir: string; alias: string; utils: string; registryVersion: number };

const registryRoot = fileURLToPath(new URL("../registry/", import.meta.url));
const registry = JSON.parse(readFileSync(join(registryRoot, "manifest.json"), "utf8")) as Record<string, RegistryEntry>;
const utilityFile = "squidui-utils.ts";

const args = process.argv.slice(2);
const command = args[0];
const valueFlags = new Set(["--dir", "--root"]);

function flag(name: string): string | undefined {
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : undefined;
}

function fail(message: string): never {
  console.error(`squidui: ${message}`);
  process.exit(1);
}

function jsonMode(): boolean { return args.includes("--json"); }
function projectRoot(): string { return resolve(flag("--root") ?? process.cwd()); }

function projectConfig(root: string): SquidUIConfig {
  const configPath = join(root, "squidui.config.json");
  if (!existsSync(configPath)) return { componentDir: "src/components/ui", alias: "@/components/ui", utils: "@/components/ui/squidui-utils", registryVersion: 1 };
  try { return { ...{ componentDir: "src/components/ui", alias: "@/components/ui", utils: "@/components/ui/squidui-utils", registryVersion: 1 }, ...JSON.parse(readFileSync(configPath, "utf8")) } as SquidUIConfig; }
  catch { fail(`configuração inválida: ${configPath}`); }
}

function destination(root: string): string {
  const target = resolve(root, flag("--dir") ?? projectConfig(root).componentDir);
  const outside = relative(root, target);
  if (outside === ".." || outside.startsWith(`..${process.platform === "win32" ? "\\" : "/"}`) || isAbsolute(outside)) fail("--dir precisa permanecer dentro da raiz do projeto");
  return target;
}

function componentNames(): string[] {
  const names: string[] = [];
  for (let index = 1; index < args.length; index += 1) {
    const current = args[index];
    if (current.startsWith("--")) { if (valueFlags.has(current)) index += 1; continue; }
    names.push(current);
  }
  return names;
}

function entries(names: string[]): Array<[string, RegistryEntry]> {
  if (names.length === 0) fail("informe pelo menos um componente");
  return names.map((name) => {
    const entry = registry[name];
    if (!entry) fail(`componente desconhecido: ${name}`);
    return [name, entry];
  });
}

function runAdd(root: string): void {
  const targetDirectory = destination(root);
  const force = args.includes("--force");
  const dryRun = args.includes("--dry-run");
  const selected = entries(componentNames());
  const changes = [...selected.map(([name, entry]) => ({ name, target: join(targetDirectory, entry.file), exists: existsSync(join(targetDirectory, entry.file)) })), { name: "squidui-utils", target: join(targetDirectory, utilityFile), exists: existsSync(join(targetDirectory, utilityFile)) }];
  const conflict = changes.find((change) => change.name !== "squidui-utils" && change.exists && !force);
  if (conflict) fail(`arquivo já existe: ${conflict.target}; use --force após revisar o diff`);
  if (jsonMode()) console.log(JSON.stringify({ command: "add", dryRun, changes }, null, 2));
  else changes.forEach((change) => console.log(`${dryRun ? "create" : "created"} ${change.target}`));
  if (dryRun) return;
  mkdirSync(targetDirectory, { recursive: true });
  selected.forEach(([, entry]) => writeFileSync(join(targetDirectory, entry.file), readFileSync(join(registryRoot, entry.file), "utf8"), "utf8"));
  if (!existsSync(join(targetDirectory, utilityFile)) || force) writeFileSync(join(targetDirectory, utilityFile), readFileSync(join(registryRoot, utilityFile), "utf8"), "utf8");
}

function runInit(root: string): void {
  const config = join(root, "squidui.config.json");
  if (existsSync(config) && !args.includes("--force")) fail(`configuração já existe: ${config}`);
  const content = `${JSON.stringify({ componentDir: "src/components/ui", alias: "@/components/ui", utils: "@/components/ui/squidui-utils", registryVersion: 1 }, null, 2)}\n`;
  if (!args.includes("--dry-run")) writeFileSync(config, content, "utf8");
  console.log(`${args.includes("--dry-run") ? "create" : "created"} ${config}`);
  const tsconfig = ["tsconfig.json", "jsconfig.json"].map((file) => join(root, file)).find((file) => existsSync(file));
  if (tsconfig) {
    try {
      const source = JSON.parse(readFileSync(tsconfig, "utf8")) as { compilerOptions?: { baseUrl?: string; paths?: Record<string, string[]> } };
      source.compilerOptions ??= {};
      source.compilerOptions.baseUrl ??= ".";
      source.compilerOptions.paths = { ...(source.compilerOptions.paths ?? {}), "@/*": ["./src/*"] };
      if (!args.includes("--dry-run")) writeFileSync(tsconfig, `${JSON.stringify(source, null, 2)}\n`, "utf8");
      console.log(`${args.includes("--dry-run") ? "update" : "updated"} ${tsconfig}: @/* -> ./src/*`);
    } catch { console.log(`could not update ${tsconfig}; add @/* -> ./src/* manually`); }
  } else {
    console.log("no tsconfig.json or jsconfig.json found; configure @/* -> ./src/* in your bundler");
  }
}

function runList(): void {
  const components = Object.keys(registry);
  console.log(jsonMode() ? JSON.stringify({ components }, null, 2) : components.join("\n"));
}

function runDiff(root: string): void {
  const targetDirectory = destination(root);
  const changes = entries(componentNames()).map(([name, entry]) => ({ name, path: join(targetDirectory, entry.file), status: existsSync(join(targetDirectory, entry.file)) ? "present" : "missing" }));
  console.log(jsonMode() ? JSON.stringify({ command: "diff", changes }, null, 2) : changes.map((change) => `${change.status}\t${change.path}`).join("\n"));
}

function runDoctor(root: string): void {
  const packageJson = existsSync(join(root, "package.json"));
  const report = { root, packageJson, node: process.versions.node, registryComponents: Object.keys(registry).length, ok: packageJson };
  console.log(jsonMode() ? JSON.stringify(report, null, 2) : [`root: ${root}`, `package.json: ${packageJson ? "found" : "missing"}`, `node: ${process.versions.node}`, `registry components: ${report.registryComponents}`, `status: ${report.ok ? "ok" : "error"}`].join("\n"));
  if (!report.ok) process.exitCode = 1;
}

const root = projectRoot();
switch (command) {
  case "add": runAdd(root); break;
  case "init": runInit(root); break;
  case "list": runList(); break;
  case "diff": runDiff(root); break;
  case "doctor": runDoctor(root); break;
  default: fail("use: init | add <component...> | list | diff <component...> | doctor");
}
