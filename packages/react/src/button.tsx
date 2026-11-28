import type { ButtonHTMLAttributes, ReactNode } from "react";
import { getThemeVariables } from "../../core/dist/index.js";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "destructive";
export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  loading?: boolean;
  children?: ReactNode;
};

export function Button({ variant = "primary", loading = false, disabled, children, style, ...props }: ButtonProps) {
  const tokens = getThemeVariables("light");
  return (
    <button
      type="button"
      data-squid-variant={variant}
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      style={{
        border: `1px solid ${tokens["--squid-color-border"]}`,
        borderRadius: tokens["--squid-radius-md"],
        padding: `${tokens["--squid-spacing-sm"]} ${tokens["--squid-spacing-lg"]}`,
        background: variant === "primary" ? tokens["--squid-color-primary"] : tokens["--squid-color-surface"],
        color: variant === "primary" ? tokens["--squid-color-primary-foreground"] : tokens["--squid-color-foreground"],
        ...style
      }}
      {...props}
    >
      {loading ? "Loading…" : children}
    </button>
  );
}
