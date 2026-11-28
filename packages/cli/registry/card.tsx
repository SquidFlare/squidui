import type { HTMLAttributes, ReactNode } from "react";

export type CardProps = HTMLAttributes<HTMLElement> & { children?: ReactNode };

export function Card({ children, ...props }: CardProps) {
  return <section {...props}>{children}</section>;
}
