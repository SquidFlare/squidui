import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean; children?: ReactNode };

export function Button({ loading = false, disabled, children, ...props }: ButtonProps) {
  return <button type="button" aria-busy={loading || undefined} disabled={disabled || loading} {...props}>{loading ? "Loading…" : children}</button>;
}
