import type { HTMLAttributes } from "react";
import { cn } from "./squidui-utils";
export type SeparatorProps = HTMLAttributes<HTMLDivElement> & { orientation?: "horizontal" | "vertical" };
export function Separator({ className = "", orientation = "horizontal", ...props }: SeparatorProps) { return <div role="separator" aria-orientation={orientation} className={cn(orientation === "horizontal" ? "h-px w-full" : "h-full w-px", "shrink-0 bg-squid-border", className)} {...props} />; }
