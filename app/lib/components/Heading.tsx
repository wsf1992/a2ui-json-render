import { cn } from "@/lib/utils";

export function Heading({
  props,
}: {
  props: { text: string; level?: "h1" | "h2" | "h3" | "h4"; color?: string | null };
}) {
  const sizeMap = { h1: "text-3xl font-bold", h2: "text-2xl font-bold", h3: "text-xl font-semibold", h4: "text-lg font-semibold" };
  const colorMap = { default: "text-gray-900", muted: "text-gray-500", accent: "text-indigo-600" };
  const Tag = props.level ?? "h2";
  return (
    <Tag className={cn(sizeMap[Tag], colorMap[(props.color as keyof typeof colorMap) ?? "default"])}>
      {props.text}
    </Tag>
  );
}
