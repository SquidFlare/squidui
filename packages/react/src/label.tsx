import type { LabelHTMLAttributes, ReactNode } from "react";
import { cn } from "./cn.js";

export type LabelProps = LabelHTMLAttributes<HTMLLabelElement> & { children?: ReactNode };

export function Label({ children, className, ...props }: LabelProps) {
  return <label className={cn("text-sm font-medium leading-none text-squid-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-70", className)} {...props}>{children}</label>;
}
