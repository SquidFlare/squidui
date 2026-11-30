import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "./cn.js";

export type AlertProps = HTMLAttributes<HTMLDivElement> & { variant?: "default" | "destructive"; title?: string; children?: ReactNode };

export function Alert({ className, variant = "default", title, children, ...props }: AlertProps) {
  return <div role="alert" className={cn("relative w-full rounded-lg border p-4 text-sm", variant === "destructive" ? "border-squid-destructive/50 text-squid-destructive" : "border-squid-border bg-squid-card text-squid-card-foreground", className)} {...props}>{title && <h3 className="mb-1 font-medium">{title}</h3>}<div>{children}</div></div>;
}
