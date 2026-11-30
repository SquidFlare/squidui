import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "./squidui-utils";

export type CardProps = HTMLAttributes<HTMLElement> & { children?: ReactNode };

export function Card({ children, className, ...props }: CardProps) {
  return <section className={cn("rounded-lg border border-squid-border bg-squid-surface p-4 text-squid-foreground", className)} {...props}>{children}</section>;
}
