import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "./cn.js";

export type AvatarProps = HTMLAttributes<HTMLSpanElement> & { src?: string; alt?: string; fallback?: ReactNode };

export function Avatar({ className, src, alt = "", fallback, children, ...props }: AvatarProps) {
  return <span className={cn("relative flex size-10 shrink-0 overflow-hidden rounded-full bg-squid-muted", className)} {...props}>{src ? <img className="aspect-square size-full object-cover" src={src} alt={alt} /> : <span className="flex size-full items-center justify-center text-sm font-medium text-squid-muted-foreground">{fallback ?? children}</span>}</span>;
}
