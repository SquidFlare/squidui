import type { InputHTMLAttributes } from "react";
import { cn } from "./squidui-utils";
export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type">;
export function Checkbox({ className = "", ...props }: CheckboxProps) { return <input type="checkbox" className={cn("size-4 rounded border-squid-border accent-squid-primary focus-visible:outline-2", className)} {...props} />; }
