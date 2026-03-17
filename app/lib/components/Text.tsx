import { cn } from "@/lib/utils";

export function Text({
  props,
}: {
  props: { content: string; size?: string | null; color?: string | null; weight?: string | null };
}) {
  const size = { sm: "text-sm", md: "text-base", lg: "text-lg" }[props.size ?? "md"] ?? "text-base";
  const color = {
    default: "text-gray-700",
    muted: "text-gray-500",
    accent: "text-indigo-600",
    success: "text-emerald-600",
    error: "text-red-600",
  }[(props.color ?? "default") as string] ?? "text-gray-700";
  const weight = { normal: "font-normal", medium: "font-medium", bold: "font-bold" }[props.weight ?? "normal"] ?? "font-normal";
  return <p className={cn(size, color, weight, "leading-relaxed")}>{props.content}</p>;
}
