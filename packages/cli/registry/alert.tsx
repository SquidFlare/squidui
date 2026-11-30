import type { HTMLAttributes } from "react";
import { cn } from "./squidui-utils";
export type AlertProps = HTMLAttributes<HTMLDivElement> & { variant?: "default" | "destructive"; title?: string };
export function Alert({ className = "", variant = "default", title, children, ...props }: AlertProps) { return <div role="alert" className={cn("rounded-lg border p-4 text-sm", variant === "destructive" ? "border-squid-destructive/50 text-squid-destructive" : "border-squid-border bg-squid-card text-squid-card-foreground", className)} {...props}>{title && <h3 className="mb-1 font-medium">{title}</h3>}{children}</div>; }
