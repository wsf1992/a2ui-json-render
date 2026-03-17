import { cn } from "@/lib/utils";

export function Button({
  props,
  emit,
}: {
  props: { label: string; variant?: string | null; size?: string | null; icon?: string | null; disabled?: boolean | null };
  emit: (event: string) => void;
}) {
  const variantMap: Record<string, string> = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm",
    secondary: "bg-gray-800 text-white hover:bg-gray-900 shadow-sm",
    outline: "border border-gray-300 text-gray-700 hover:bg-gray-50",
    ghost: "text-gray-600 hover:bg-gray-100",
    danger: "bg-red-600 text-white hover:bg-red-700 shadow-sm",
  };
  const sizeMap = { sm: "px-3 py-1.5 text-sm", md: "px-4 py-2 text-sm", lg: "px-5 py-2.5 text-base" };
  const v = props.variant ?? "primary";
  const s = props.size ?? "md";
  return (
    <button
      onClick={() => emit("press")}
      disabled={props.disabled ?? false}
      className={cn(
        "inline-flex items-center gap-2 rounded-lg font-medium transition-colors cursor-pointer",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        variantMap[v] ?? variantMap.primary,
        sizeMap[s as keyof typeof sizeMap] ?? sizeMap.md
      )}
    >
      {props.icon && <span>{props.icon}</span>}
      {props.label}
    </button>
  );
}
