import { useState, type ButtonHTMLAttributes } from "react";
import { cn } from "./cn.js";

export type SwitchProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> & { checked?: boolean; defaultChecked?: boolean; onCheckedChange?: (checked: boolean) => void };

export function Switch({ className, checked, defaultChecked = false, onCheckedChange, onClick, ...props }: SwitchProps) {
  const [uncontrolled, setUncontrolled] = useState(defaultChecked);
  const value = checked ?? uncontrolled;
  return <button type="button" role="switch" aria-checked={value} className={cn("inline-flex h-6 w-11 shrink-0 items-center rounded-full border-2 border-transparent bg-squid-muted transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-squid-ring data-[state=checked]:bg-squid-primary", value && "bg-squid-primary", className)} data-state={value ? "checked" : "unchecked"} onClick={(event) => { const next = !value; if (checked === undefined) setUncontrolled(next); onCheckedChange?.(next); onClick?.(event); }} {...props}><span className={cn("pointer-events-none block size-5 rounded-full bg-white shadow-sm transition-transform", value && "translate-x-5")} /></button>;
}
