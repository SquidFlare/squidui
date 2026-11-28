import type { InputHTMLAttributes } from "react";

export type InputProps = InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean };

export function Input({ invalid = false, ...props }: InputProps) {
  return <input aria-invalid={invalid || undefined} {...props} />;
}
