import { cn } from "@/lib/utils";

export function ProgressBar({
  props,
}: {
  props: { label: string; value: number; color?: string | null };
}) {
  const colorMap: Record<string, string> = {
    blue: "bg-blue-500",
    green: "bg-emerald-500",
    yellow: "bg-amber-400",
    red: "bg-red-500",
    purple: "bg-purple-500",
  };
  const bar = colorMap[props.color ?? "blue"] ?? "bg-blue-500";
  const pct = Math.min(100, Math.max(0, props.value));
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between">
        <span className="text-sm font-medium text-gray-700">{props.label}</span>
        <span className="text-sm font-medium text-gray-500">{pct}%</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2">
        <div className={cn("h-2 rounded-full transition-all duration-500", bar)} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
