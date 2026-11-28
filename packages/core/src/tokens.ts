export type ColorScheme = "light" | "dark";

export type ColorTokens = {
  background: string;
  foreground: string;
  surface: string;
  surfaceMuted: string;
  border: string;
  primary: string;
  primaryForeground: string;
  destructive: string;
  destructiveForeground: string;
  focusRing: string;
};

export type SpacingTokens = {
  none: 0;
  xs: "0.25rem";
  sm: "0.5rem";
  md: "0.75rem";
  lg: "1rem";
  xl: "1.5rem";
  "2xl": "2rem";
  "3xl": "3rem";
};

export type RadiusTokens = {
  none: "0px";
  sm: "0.25rem";
  md: "0.5rem";
  lg: "0.75rem";
  full: "9999px";
};

export type ThemeTokens = {
  color: ColorTokens;
  spacing: SpacingTokens;
  radius: RadiusTokens;
  motion: {
    fast: "120ms";
    normal: "200ms";
    slow: "320ms";
  };
};

export const lightTheme: ThemeTokens = {
  color: {
    background: "#ffffff",
    foreground: "#171717",
    surface: "#ffffff",
    surfaceMuted: "#f5f5f5",
    border: "#d4d4d4",
    primary: "#0f766e",
    primaryForeground: "#ffffff",
    destructive: "#b91c1c",
    destructiveForeground: "#ffffff",
    focusRing: "#0f766e"
  },
  spacing: { none: 0, xs: "0.25rem", sm: "0.5rem", md: "0.75rem", lg: "1rem", xl: "1.5rem", "2xl": "2rem", "3xl": "3rem" },
  radius: { none: "0px", sm: "0.25rem", md: "0.5rem", lg: "0.75rem", full: "9999px" },
  motion: { fast: "120ms", normal: "200ms", slow: "320ms" }
};

export const darkTheme: ThemeTokens = {
  ...lightTheme,
  color: {
    ...lightTheme.color,
    background: "#171717",
    foreground: "#fafafa",
    surface: "#262626",
    surfaceMuted: "#404040",
    border: "#525252",
    primary: "#2dd4bf",
    primaryForeground: "#042f2e",
    destructive: "#f87171",
    destructiveForeground: "#450a0a",
    focusRing: "#2dd4bf"
  }
};

export const themes: Record<ColorScheme, ThemeTokens> = { light: lightTheme, dark: darkTheme };

const kebabCase = (value: string) => value.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

export function toCssVariables(tokens: ThemeTokens): Record<`--squid-${string}`, string> {
  const variables: Record<`--squid-${string}`, string> = {};
  for (const [groupName, group] of Object.entries(tokens)) {
    for (const [tokenName, value] of Object.entries(group)) {
      variables[`--squid-${kebabCase(groupName)}-${kebabCase(tokenName)}`] = String(value);
    }
  }
  return variables;
}