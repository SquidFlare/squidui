import type { ColorScheme, ThemeTokens } from "./tokens.js";
import { themes, toCssVariables } from "./tokens.js";

export type ThemeMode = ColorScheme | "system";

export function getTheme(mode: ColorScheme): ThemeTokens {
  return themes[mode];
}

export function getThemeVariables(mode: ColorScheme): Record<`--squid-${string}`, string> {
  return toCssVariables(getTheme(mode));
}

export function getThemeAttribute(mode: ThemeMode): string {
  return mode;
}