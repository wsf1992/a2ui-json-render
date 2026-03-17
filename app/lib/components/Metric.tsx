import { cn } from "@/lib/utils";

export function Metric({
  props,
}: {
  props: { label: string; value: string; change?: string | null; trend?: string | null; format?: string | null };
}) {
  const trendColor = props.trend === "up" ? "text-emerald-600" : props.trend === "down" ? "text-red-500" : "text-gray-400";
  const trendArrow = props.trend === "up" ? "↑" : props.trend === "down" ? "↓" : "→";
  return (
    <div className="flex flex-col gap-1">
      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">{props.label}</p>
      <p className="text-2xl font-bold text-gray-900 tabular-nums">{props.value}</p>
      {props.change && (
        <p className={cn("text-sm font-medium", trendColor)}>
          {trendArrow} {props.change}
        </p>
      )}
    </div>
  );
}
