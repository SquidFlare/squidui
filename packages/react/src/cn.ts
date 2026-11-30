export type ClassValue = string | false | null | undefined;

const paddingOrMargin = /^(p|m)([trblxyse]?)-/;
const textSize = /^text-(xs|sm|base|lg|xl|[2-9]xl)(?:\/.*)?$/;
const textAlign = /^text-(left|center|right|justify|start|end)$/;
const borderWidth = /^border(?:-[trblxyse])?(?:-0|-2|-4|-8)?$/;

const conflictGroups = [
  /^bg-/,
  /^rounded(?:-|$)/,
  /^h-/,
  /^w-/,
  /^min-h-/,
  /^min-w-/,
  /^max-h-/,
  /^max-w-/,
  /^flex(?:-|$)/,
  /^items-/,
  /^justify-/,
  /^gap-/,
];

function conflictKey(token: string): string | undefined {
  const variantPrefix = token.match(/^(?:(?:hover|focus|focus-visible|active|disabled|dark|sm|md|lg|xl):)+/)?.[0] || "";
  const normalized = token.slice(variantPrefix.length);
  const scoped = (key: string) => `${variantPrefix}${key}`;
  const spacing = normalized.match(paddingOrMargin);
  if (spacing) return scoped(`${spacing[1]}${spacing[2] || "all"}`);
  if (textSize.test(normalized)) return scoped("text-size");
  if (textAlign.test(normalized)) return scoped("text-align");
  if (normalized.startsWith("text-")) return scoped("text-color");
  if (borderWidth.test(normalized)) return scoped("border-width");
  if (normalized.startsWith("border-")) return scoped("border-color");
  const group = conflictGroups.find((pattern) => pattern.test(normalized));
  return group ? scoped(group.source) : undefined;
}

/** Joins Tailwind classes and lets the last class in a known utility group win. */
export function cn(...classes: ClassValue[]) {
  const output: string[] = [];
  const indexes = new Map<string, number>();
  for (const value of classes) {
    if (!value) continue;
    for (const token of value.split(/\s+/).filter(Boolean)) {
      const key = conflictKey(token);
      if (key && indexes.has(key)) output[indexes.get(key)!] = token;
      else { if (key) indexes.set(key, output.length); output.push(token); }
    }
  }
  return output.join(" ");
}
