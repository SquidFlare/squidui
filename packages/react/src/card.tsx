import type { HTMLAttributes, ReactNode } from "react";

export type CardProps = HTMLAttributes<HTMLElement> & { children?: ReactNode };

export function Card({ children, style, ...props }: CardProps) {
  return <section style={{ border: "1px solid var(--squid-color-border, #d4d4d4)", borderRadius: "0.5rem", padding: "1rem", ...style }} {...props}>{children}</section>;
}
