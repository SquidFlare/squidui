export type ClassValue = string | false | null | undefined;

const conflictGroups = [/^bg-/, /^text-/, /^border(?:-|$)/, /^rounded(?:-|$)/, /^p[trblxyse]?-/ , /^m[trblxyse]?-/ , /^h-/, /^w-/, /^min-h-/, /^min-w-/, /^max-h-/, /^max-w-/, /^flex(?:-|$)/, /^items-/, /^justify-/, /^gap-/];

function conflictKey(token: string): string | undefined {
  const normalized = token.replace(/^(?:hover|focus|focus-visible|active|disabled|dark|sm|md|lg|xl):/, "");
  return conflictGroups.find((pattern) => pattern.test(normalized))?.source;
}

export function cn(...classes: ClassValue[]) {
  const output: string[] = [];
  const indexes = new Map<string, number>();
  for (const value of classes) for (const token of value?.split(/\s+/).filter(Boolean) ?? []) {
    const key = conflictKey(token);
    if (key && indexes.has(key)) output[indexes.get(key)!] = token;
    else { if (key) indexes.set(key, output.length); output.push(token); }
  }
  return output.join(" ");
}
