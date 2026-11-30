import { useState, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "./squidui-utils";
export type TabItem = { value: string; label: ReactNode; content: ReactNode };
export type TabsProps = HTMLAttributes<HTMLDivElement> & { items: TabItem[]; defaultValue?: string };
export function Tabs({ className = "", items, defaultValue, ...props }: TabsProps) { const [value, setValue] = useState(defaultValue ?? items[0]?.value); const active = items.find((item) => item.value === value) ?? items[0]; return <div className={cn(className)} {...props}><div role="tablist" className="inline-flex rounded-md bg-squid-muted p-1">{items.map((item) => <button type="button" role="tab" aria-selected={item.value === active?.value} className="rounded px-3 py-1.5 text-sm" onClick={() => setValue(item.value)} key={item.value}>{item.label}</button>)}</div><div role="tabpanel" className="mt-3">{active?.content}</div></div>; }
