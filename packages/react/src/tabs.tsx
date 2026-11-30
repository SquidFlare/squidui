import { useState, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "./cn.js";

export type TabItem = { value: string; label: ReactNode; content: ReactNode };
export type TabsProps = HTMLAttributes<HTMLDivElement> & { items: TabItem[]; defaultValue?: string; value?: string; onValueChange?: (value: string) => void };

export function Tabs({ className, items, defaultValue, value, onValueChange, ...props }: TabsProps) {
  const [internal, setInternal] = useState(defaultValue ?? items[0]?.value ?? "");
  const selected = value ?? internal;
  const change = (next: string) => { if (value === undefined) setInternal(next); onValueChange?.(next); };
  const active = items.find((item) => item.value === selected) ?? items[0];
  return <div className={cn("w-full", className)} {...props}><div role="tablist" className="inline-flex h-10 items-center justify-center rounded-md bg-squid-muted p-1">{items.map((item) => <button type="button" role="tab" aria-selected={item.value === active?.value} className={cn("rounded px-3 py-1.5 text-sm font-medium text-squid-muted-foreground transition-colors", item.value === active?.value && "bg-squid-background text-squid-foreground shadow-sm")} key={item.value} onClick={() => change(item.value)}>{item.label}</button>)}</div>{active && <div role="tabpanel" className="mt-3 outline-none">{active.content}</div>}</div>;
}
