import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Stack({
  props,
  children,
}: {
  props: { direction?: "row" | "col"; gap?: "sm" | "md" | "lg"; align?: string | null; wrap?: boolean | null };
  children?: ReactNode;
}) {
  const dir = props.direction === "row" ? "flex-row" : "flex-col";
  const gap = { sm: "gap-2", md: "gap-4", lg: "gap-6" }[props.gap ?? "md"];
  const align =
    props.align === "center"
      ? "items-center"
      : props.align === "end"
      ? "items-end"
      : props.align === "start"
      ? "items-start"
      : "items-stretch";
  return (
    <div className={cn("flex", dir, gap, align, props.wrap ? "flex-wrap" : "")}>
      {children}
    </div>
  );
}
