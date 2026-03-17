import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Card({
  props,
  children,
}: {
  props: { title?: string | null; subtitle?: string | null; variant?: string | null; padding?: string | null };
  children?: ReactNode;
}) {
  const pad = { sm: "p-3", md: "p-5", lg: "p-7" }[props.padding ?? "md"] ?? "p-5";
  const variant =
    props.variant === "outline"
      ? "border border-gray-200 bg-white"
      : props.variant === "filled"
      ? "bg-gray-50 border border-gray-100"
      : "bg-white border border-gray-200 shadow-sm";
  return (
    <div className={cn("rounded-xl", pad, variant)}>
      {props.title && (
        <div className="mb-3">
          <p className="text-base font-semibold text-gray-900">{props.title}</p>
          {props.subtitle && <p className="text-sm text-gray-500 mt-0.5">{props.subtitle}</p>}
        </div>
      )}
      {children}
    </div>
  );
}
