import type { HTMLAttributes } from "react";
import { cn } from "./squidui-utils";
export type SkeletonProps = HTMLAttributes<HTMLDivElement>;
export function Skeleton({ className = "", ...props }: SkeletonProps) { return <div aria-hidden="true" className={cn("animate-pulse rounded-md bg-squid-muted", className)} {...props} />; }
