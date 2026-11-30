import type { LabelHTMLAttributes, ReactNode } from "react";
import { cn } from "./squidui-utils";

export type LabelProps = LabelHTMLAttributes<HTMLLabelElement> & { children?: ReactNode };

export function Label({ children, className, ...props }: LabelProps) {
  return <label className={cn("text-sm font-medium leading-none text-squid-foreground", className)} {...props}>{children}</label>;
}
