import type { ThemeTokens } from "../../core/dist/index.js";

export type NativeButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "destructive";
export type NativeButtonProps = { variant?: NativeButtonVariant; disabled?: boolean; loading?: boolean; accessibilityLabel?: string };

export function getNativeButtonA11yProps(props: NativeButtonProps): { accessible: true; accessibilityRole: "button"; accessibilityState: { disabled: boolean; busy: boolean } } {
  return { accessible: true, accessibilityRole: "button", accessibilityState: { disabled: props.disabled === true, busy: props.loading === true } };
}

export function getNativeTheme(tokens: ThemeTokens): ThemeTokens {
  return tokens;
}
