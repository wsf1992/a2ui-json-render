"use client";

import { defineRegistry } from "@json-render/react";
import { catalog } from "./catalog";
import type { ReactNode } from "react";
import { Eye, PenLine, FileText } from "lucide-react";

// ── helpers ──────────────────────────────────────────────────────────────────

function cn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(" ");
}

// ── component implementations ─────────────────────────────────────────────────

const Stack = ({
  props,
  children,
}: {
  props: { direction?: "row" | "col"; gap?: "sm" | "md" | "lg"; align?: string | null; wrap?: boolean | null };
  children?: ReactNode;
}) => {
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
};

const Card = ({
  props,
  children,
}: {
  props: { title?: string | null; subtitle?: string | null; variant?: string | null; padding?: string | null };
  children?: ReactNode;
}) => {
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
};

const Heading = ({
  props,
}: {
  props: { text: string; level?: "h1" | "h2" | "h3" | "h4"; color?: string | null };
}) => {
  const sizeMap = { h1: "text-3xl font-bold", h2: "text-2xl font-bold", h3: "text-xl font-semibold", h4: "text-lg font-semibold" };
  const colorMap = { default: "text-gray-900", muted: "text-gray-500", accent: "text-indigo-600" };
  const Tag = props.level ?? "h2";
  return (
    <Tag className={cn(sizeMap[Tag], colorMap[(props.color as keyof typeof colorMap) ?? "default"])}>
      {props.text}
    </Tag>
  );
};

const Text = ({
  props,
}: {
  props: { content: string; size?: string | null; color?: string | null; weight?: string | null };
}) => {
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
};

const Metric = ({
  props,
}: {
  props: { label: string; value: string; change?: string | null; trend?: string | null; format?: string | null };
}) => {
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
};

const Button = ({
  props,
  emit,
}: {
  props: { label: string; variant?: string | null; size?: string | null; icon?: string | null; disabled?: boolean | null };
  emit: (event: string) => void;
}) => {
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
};

const Badge = ({ props }: { props: { label: string; color?: string | null } }) => {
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
};

const Divider = ({ props }: { props: { label?: string | null } }) => (
  <div className="flex items-center gap-3 my-1">
    <div className="flex-1 h-px bg-gray-200" />
    {props.label && <span className="text-xs text-gray-400 font-medium">{props.label}</span>}
    {props.label && <div className="flex-1 h-px bg-gray-200" />}
  </div>
);

const Avatar = ({
  props,
}: {
  props: { name: string; role?: string | null; initials?: string | null; color?: string | null };
}) => {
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
};

const ProgressBar = ({
  props,
}: {
  props: { label: string; value: number; color?: string | null };
}) => {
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
};

const ContractCard = ({
  props,
  emit,
}: {
  props: {
    title: string;
    subtitle: string;
    fileName: string;
    contractNo: string;
    purchaseAmount: string;
    riskLevel: string;
    expectedReturn: string;
  };
  emit: (event: string) => void;
}) => (
  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 w-80 flex flex-col gap-4">
    <div className="flex items-start gap-3">
      <div className="flex-shrink-0 w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
        <FileText className="w-5 h-5 text-blue-400" />
      </div>
      <div className="flex flex-col">
        <span className="text-base font-semibold text-gray-900">{props.title}</span>
        <span className="text-sm text-gray-400 leading-snug mt-0.5">{props.subtitle}</span>
      </div>
    </div>
    <div className="border-t border-gray-100" />
    <div className="flex items-start gap-3">
      <div className="flex-shrink-0 w-9 h-9 bg-red-500 rounded-lg flex items-center justify-center">
        <span className="text-white text-xs font-bold">PDF</span>
      </div>
      <div className="flex flex-col">
        <span className="text-sm font-medium text-gray-800 leading-snug">{props.fileName}</span>
        <span className="text-xs text-gray-400 mt-0.5">合同编号 {props.contractNo}</span>
      </div>
    </div>
    <div className="border-t border-gray-100" />
    <div className="flex items-start gap-2">
      <div className="flex-1">
        <div className="text-xs text-gray-400 mb-1">认购金额</div>
        <div className="text-base font-semibold text-gray-900">{props.purchaseAmount}</div>
      </div>
      <div className="flex-1">
        <div className="text-xs text-gray-400 mb-1">风险等级</div>
        <div className="text-base font-semibold text-gray-900">{props.riskLevel}</div>
      </div>
      <div className="flex-1">
        <div className="text-xs text-gray-400 mb-1">预期收益</div>
        <div className="text-base font-semibold text-orange-500">{props.expectedReturn}</div>
      </div>
    </div>
    <div className="flex gap-3">
      <button
        onClick={() => emit("preview")}
        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
      >
        <Eye className="w-4 h-4" />
        预览合同
      </button>
      <button
        onClick={() => emit("sign")}
        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-blue-500 text-sm font-medium text-white hover:bg-blue-600 transition-colors"
      >
        <PenLine className="w-4 h-4" />
        签署合同
      </button>
    </div>
  </div>
);

// ── registry ──────────────────────────────────────────────────────────────────

export const { registry } = defineRegistry(catalog, {
  components: {
    Stack: ({ props, children }) => <Stack props={props} children={children} />,
    Card: ({ props, children }) => <Card props={props} children={children} />,
    Heading: ({ props }) => <Heading props={props} />,
    Text: ({ props }) => <Text props={props} />,
    Metric: ({ props }) => <Metric props={props} />,
    Button: ({ props, emit }) => <Button props={props} emit={emit} />,
    Badge: ({ props }) => <Badge props={props} />,
    Divider: ({ props }) => <Divider props={props} />,
    Avatar: ({ props }) => <Avatar props={props} />,
    ProgressBar: ({ props }) => <ProgressBar props={props} />,
    ContractCard: ({ props, emit }) => <ContractCard props={props} emit={emit} />,
  },
  actions: {
    button_click: async () => {},
    refresh: async () => {},
  },
});
