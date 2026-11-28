#!/usr/bin/env node
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const registry: Record<string, string> = {
  button: `import type { ButtonHTMLAttributes, ReactNode } from "react";\n\nexport type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean; children?: ReactNode };\n\nexport function Button({ loading = false, disabled, children, ...props }: ButtonProps) {\n  return <button type="button" aria-busy={loading || undefined} disabled={disabled || loading} {...props}>{loading ? "Loading…" : children}</button>;\n}\n`,
  input: `import type { InputHTMLAttributes } from "react";\n\nexport type InputProps = InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean };\n\nexport function Input({ invalid = false, ...props }: InputProps) {\n  return <input aria-invalid={invalid || undefined} {...props} />;\n}\n`
  ,
  label: `import type { LabelHTMLAttributes, ReactNode } from "react";\n\nexport type LabelProps = LabelHTMLAttributes<HTMLLabelElement> & { children?: ReactNode };\n\nexport function Label({ children, ...props }: LabelProps) {\n  return <label {...props}>{children}</label>;\n}\n`,
  card: `import type { HTMLAttributes, ReactNode } from "react";\n\nexport type CardProps = HTMLAttributes<HTMLElement> & { children?: ReactNode };\n\nexport function Card({ children, ...props }: CardProps) {\n  return <section {...props}>{children}</section>;\n}\n`
};

function fail(message: string): never { console.error(`squidui: ${message}`); process.exit(1); }
function value(flag: string): string | undefined { const index = process.argv.indexOf(flag); return index >= 0 ? process.argv[index + 1] : undefined; }

const command = process.argv[2];
if (command !== "add") fail("use: squidui add <component...> [--dir src/components/ui] [--dry-run]");
const dryRun = process.argv.includes("--dry-run");
const destination = resolve(value("--dir") ?? "src/components/ui");
const names = process.argv.slice(3).filter((arg) => !arg.startsWith("--") && arg !== value("--dir"));
if (names.length === 0) fail("informe pelo menos um componente");
for (const name of names) {
  const source = registry[name];
  if (!source) fail(`componente desconhecido: ${name}`);
  const target = join(destination, `${name}.tsx`);
  if (existsSync(target) && !process.argv.includes("--force")) fail(`arquivo já existe: ${target}; use --force após revisar o diff`);
  if (dryRun) { console.log(`create ${target}`); continue; }
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, source, "utf8");
  console.log(`created ${target}`);
}
