import type { HTMLAttributes } from "react";
import { cn } from "./cn.js";

export type ChartPoint = { label: string; value: number };
export type ChartType = "line" | "area" | "bar" | "pie" | "donut";
export type ChartProps = HTMLAttributes<HTMLDivElement> & {
  data: ChartPoint[];
  type?: ChartType;
  color?: string;
  colors?: string[];
  formatValue?: (value: number) => string;
};

export function Chart({ data, type = "line", color = "currentColor", colors = ["#8bc34a", "#5b8def", "#e88b75", "#c084fc"], formatValue = String, className, ...props }: ChartProps) {
  const max = Math.max(...data.map((point) => point.value), 1);
  const width = 320;
  const height = 120;
  const points = data.map((point, index) => `${(index / Math.max(data.length - 1, 1)) * width},${height - (point.value / max) * (height - 18)}`).join(" ");
  const total = Math.max(data.reduce((sum, point) => sum + Math.max(point.value, 0), 0), 1);
  const gradient = data.map((point, index) => `${colors[index % colors.length]} ${(data.slice(0, index).reduce((sum, item) => sum + Math.max(item.value, 0), 0) / total) * 100}% ${(data.slice(0, index + 1).reduce((sum, item) => sum + Math.max(item.value, 0), 0) / total) * 100}%`).join(", ");

  return (
    <div className={cn("grid w-full gap-2 squid-chart", `squid-chart-${type}`, className)} {...props}>
      {type === "pie" || type === "donut" ? <div className="relative aspect-square w-full max-w-28 rounded-full squid-chart-donut" role="img" aria-label={`${type} chart`} style={{ background: `conic-gradient(${gradient})` }} /> : type === "bar" ? <div className="flex h-[84px] items-end justify-between gap-2 squid-chart-bars" role="img" aria-label="Bar chart">{data.map((point, index) => <span className="block min-h-1.5 flex-1 rounded-t-md" key={point.label} style={{ height: `${(point.value / max) * 100}%`, background: colors[index % colors.length] }} />)}</div> : <svg className="h-[84px] w-full overflow-visible" role="img" aria-label={`${type} chart`} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none"><polyline points={type === "area" ? `0,${height} ${points} ${width},${height}` : points} fill={type === "area" ? color : "none"} fillOpacity={type === "area" ? 0.2 : 0} stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>}
      {type === "donut" && <span className="squid-chart-center">{formatValue(total)}</span>}
      <div className="flex justify-between gap-1 squid-chart-labels">
        {data.map((point, index) => <span className="flex items-center gap-1" key={point.label}><i className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: colors[index % colors.length] }} /><b>{point.label}</b><small>{formatValue(point.value)}</small></span>)}
      </div>
    </div>
  );
}
