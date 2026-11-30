import { useEffect, useId, useState, type ReactNode } from "react";
import { cn } from "./cn.js";

export type DialogProps = { className?: string; trigger?: ReactNode; title: string; description?: string; children?: ReactNode; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void };

export function Dialog({ className, trigger, title, description, children, open, defaultOpen = false, onOpenChange }: DialogProps) {
  const [internal, setInternal] = useState(defaultOpen);
  const titleId = useId();
  const isOpen = open ?? internal;
  const setOpen = (next: boolean) => { if (open === undefined) setInternal(next); onOpenChange?.(next); };
  useEffect(() => { if (!isOpen) return; const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); }; window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey); }, [isOpen]);
  return <>{trigger && <span onClick={() => setOpen(true)}>{trigger}</span>}{isOpen && <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="presentation" onMouseDown={() => setOpen(false)}><div role="dialog" aria-modal="true" aria-labelledby={titleId} className={cn("relative w-full max-w-lg rounded-lg border border-squid-border bg-squid-background p-6 text-squid-foreground shadow-lg", className)} onMouseDown={(event) => event.stopPropagation()}><h2 id={titleId} className="text-lg font-semibold">{title}</h2>{description && <p className="mt-1 text-sm text-squid-muted-foreground">{description}</p>}<div className={cn("mt-4")}>{children}</div><button type="button" aria-label="Close dialog" className="absolute right-4 top-4 rounded p-1 text-squid-muted-foreground hover:bg-squid-muted" onClick={() => setOpen(false)}>×</button></div></div>}</>;
}
