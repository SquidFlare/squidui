#!/usr/bin/env node
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve, isAbsolute } from "node:path";

type RegistryEntry = { file: string; source: string };

const registry: Record<string, RegistryEntry> = {
  button: { file: "button.tsx", source: `import type { ButtonHTMLAttributes, ReactNode } from "react";\n\nexport type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean; children?: ReactNode };\n\nexport function Button({ loading = false, disabled, children, ...props }: ButtonProps) {\n  return <button type="button" aria-busy={loading || undefined} disabled={disabled || loading} {...props}>{loading ? "Loading…" : children}</button>;\n}\n` },
  input: { file: "input.tsx", source: `import type { InputHTMLAttributes } from "react";\n\nexport type InputProps = InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean };\n\nexport function Input({ invalid = false, ...props }: InputProps) {\n  return <input aria-invalid={invalid || undefined} {...props} />;\n}\n` },
  label: { file: "label.tsx", source: `import type { LabelHTMLAttributes, ReactNode } from "react";\n\nexport type LabelProps = LabelHTMLAttributes<HTMLLabelElement> & { children?: ReactNode };\n\nexport function Label({ children, ...props }: LabelProps) {\n  return <label {...props}>{children}</label>;\n}\n` },
  card: { file: "card.tsx", source: `import type { HTMLAttributes, ReactNode } from "react";\n\nexport type CardProps = HTMLAttributes<HTMLElement> & { children?: ReactNode };\n\nexport function Card({ children, ...props }: CardProps) {\n  return <section {...props}>{children}</section>;\n}\n` }
};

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

function destination(root: string): string {
  const target = resolve(root, flag("--dir") ?? "src/components/ui");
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
  const changes = selected.map(([name, entry]) => ({ name, target: join(targetDirectory, entry.file), exists: existsSync(join(targetDirectory, entry.file)) }));
  const conflict = changes.find((change) => change.exists && !force);
  if (conflict) fail(`arquivo já existe: ${conflict.target}; use --force após revisar o diff`);
  if (jsonMode()) console.log(JSON.stringify({ command: "add", dryRun, changes }, null, 2));
  else changes.forEach((change) => console.log(`${dryRun ? "create" : "created"} ${change.target}`));
  if (dryRun) return;
  mkdirSync(targetDirectory, { recursive: true });
  selected.forEach(([, entry]) => writeFileSync(join(targetDirectory, entry.file), entry.source, "utf8"));
}

function runInit(root: string): void {
  const config = join(root, "squidui.config.json");
  if (existsSync(config) && !args.includes("--force")) fail(`configuração já existe: ${config}`);
  const content = `${JSON.stringify({ componentDir: "src/components/ui", registryVersion: 1 }, null, 2)}\n`;
  if (!args.includes("--dry-run")) writeFileSync(config, content, "utf8");
  console.log(`${args.includes("--dry-run") ? "create" : "created"} ${config}`);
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
