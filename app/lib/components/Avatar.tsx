import { cn } from "@/lib/utils";

export function Avatar({
  props,
}: {
  props: { name: string; role?: string | null; initials?: string | null; color?: string | null };
}) {
  const colorMap: Record<string, string> = {
    blue: "bg-blue-500",
    green: "bg-emerald-500",
    purple: "bg-purple-500",
    orange: "bg-orange-500",
    pink: "bg-pink-500",
  };
  const initials = props.initials ?? props.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
  const bg = colorMap[props.color ?? "blue"] ?? "bg-blue-500";
  return (
    <div className="flex items-center gap-3">
      <div className={cn("w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-semibold flex-shrink-0", bg)}>
        {initials}
      </div>
      <div>
        <p className="text-sm font-semibold text-gray-900">{props.name}</p>
        {props.role && <p className="text-xs text-gray-500">{props.role}</p>}
      </div>
    </div>
  );
}
