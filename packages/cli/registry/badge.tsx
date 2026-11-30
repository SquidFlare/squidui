import type { HTMLAttributes } from "react";
import { cn } from "./squidui-utils";
export type BadgeProps = HTMLAttributes<HTMLSpanElement> & { variant?: "default" | "secondary" | "outline" | "destructive" };
export function Badge({ className = "", variant = "default", ...props }: BadgeProps) { const styles = { default: "bg-squid-primary text-squid-primary-foreground", secondary: "bg-squid-secondary text-squid-secondary-foreground", outline: "border border-squid-border", destructive: "bg-squid-destructive text-squid-destructive-foreground" }; return <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", styles[variant], className)} {...props} />; }
