import type { HTMLAttributes } from "react";
import { cn } from "./cn.js";

export type BadgeVariant = "default" | "secondary" | "outline" | "destructive";
export type BadgeProps = HTMLAttributes<HTMLSpanElement> & { variant?: BadgeVariant };

const variants: Record<BadgeVariant, string> = {
  default: "bg-squid-primary text-squid-primary-foreground",
  secondary: "bg-squid-secondary text-squid-secondary-foreground",
  outline: "border border-squid-border bg-transparent text-squid-foreground",
  destructive: "bg-squid-destructive text-squid-destructive-foreground",
};

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", variants[variant], className)} {...props} />;
}
