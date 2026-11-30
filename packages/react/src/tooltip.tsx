import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "./cn.js";

export type TooltipProps = Omit<HTMLAttributes<HTMLSpanElement>, "content"> & { content: ReactNode; children: ReactNode };

export function Tooltip({ className, content, children, ...props }: TooltipProps) {
  return <span className={cn("group relative inline-flex", className)} {...props}><span tabIndex={0}>{children}</span><span role="tooltip" className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 -translate-x-1/2 rounded bg-squid-foreground px-2 py-1 text-xs text-squid-background opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">{content}</span></span>;
}
