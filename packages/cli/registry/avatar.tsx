import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "./squidui-utils";
export type AvatarProps = HTMLAttributes<HTMLSpanElement> & { src?: string; alt?: string; fallback?: ReactNode };
export function Avatar({ className = "", src, alt = "", fallback, children, ...props }: AvatarProps) { return <span className={cn("relative flex size-10 overflow-hidden rounded-full bg-squid-muted", className)} {...props}>{src ? <img className="size-full object-cover" src={src} alt={alt} /> : <span className="flex size-full items-center justify-center text-sm font-medium">{fallback ?? children}</span>}</span>; }
