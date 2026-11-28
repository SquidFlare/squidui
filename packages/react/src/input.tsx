import type { InputHTMLAttributes } from "react";

export type InputProps = InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean };

export function Input({ invalid = false, style, ...props }: InputProps) {
  return <input aria-invalid={invalid || undefined} data-squid-invalid={invalid || undefined} style={{ minHeight: "2.5rem", padding: "0.5rem 0.75rem", ...style }} {...props} />;
}
