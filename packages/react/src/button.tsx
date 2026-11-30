import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "./cn.js";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "destructive";
export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  loading?: boolean;
  children?: ReactNode;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-squid-primary text-squid-primary-foreground hover:bg-squid-primary/90",
  secondary: "bg-squid-secondary text-squid-secondary-foreground hover:bg-squid-secondary/80",
  outline: "border-squid-border bg-transparent text-squid-foreground hover:bg-squid-muted",
  ghost: "border-transparent bg-transparent text-squid-foreground hover:bg-squid-muted",
  destructive: "border-squid-destructive bg-squid-destructive text-squid-destructive-foreground hover:bg-squid-destructive/90"
};

export function Button({ variant = "primary", loading = false, disabled, children, className, ...props }: ButtonProps) {
  return (
    <button
      type="button"
      data-squid-variant={variant}
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      className={cn("inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-md border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-squid-ring disabled:pointer-events-none disabled:opacity-50", variantClasses[variant], className)}
      {...props}
    >
      {loading ? "Loading…" : children}
    </button>
  );
}
