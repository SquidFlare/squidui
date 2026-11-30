import type { InputHTMLAttributes } from "react";
import { cn } from "./squidui-utils";

export type InputProps = InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean };

export function Input({ invalid = false, className, ...props }: InputProps) {
  return <input aria-invalid={invalid || undefined} data-squid-invalid={invalid || undefined} className={cn("flex min-h-10 w-full rounded-md border border-squid-border bg-squid-background px-3 py-2 text-sm text-squid-foreground outline-none transition-colors placeholder:text-squid-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-squid-ring disabled:cursor-not-allowed disabled:opacity-50", invalid && "border-squid-destructive", className)} {...props} />;
}
