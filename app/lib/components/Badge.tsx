import { cn } from "@/lib/utils";

export function Badge({ props }: { props: { label: string; color?: string | null } }) {
  const colorMap: Record<string, string> = {
    default: "bg-gray-100 text-gray-700",
    blue: "bg-blue-100 text-blue-700",
    green: "bg-emerald-100 text-emerald-700",
    yellow: "bg-amber-100 text-amber-700",
    red: "bg-red-100 text-red-700",
    purple: "bg-purple-100 text-purple-700",
  };
  const c = props.color ?? "default";
  return (
    <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium", colorMap[c] ?? colorMap.default)}>
      {props.label}
    </span>
  );
}
