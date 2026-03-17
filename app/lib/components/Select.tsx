import { useBoundProp } from "@json-render/react";
import { cn } from "@/lib/utils";

export function Select({
  props,
  bindings,
  emit,
}: {
  props: {
    value?: string;
    options: Array<{ label: string; value: string }>;
    placeholder?: string | null;
    label?: string | null;
    disabled?: boolean | null;
  };
  bindings?: Record<string, string>;
  emit: (event: string) => void;
}) {
  const [value, setValue] = useBoundProp<string>(props.value, bindings?.value);
  const options = Array.isArray(props.options) ? props.options : [];
  return (
    <div className="flex flex-col gap-1.5">
      {props.label && (
        <label className="text-sm font-medium text-gray-700">{props.label}</label>
      )}
      <select
        value={value ?? ""}
        disabled={props.disabled ?? false}
        onChange={(e) => { setValue(e.target.value); emit("change"); }}
        className={cn(
          "px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white appearance-none",
          "focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent",
          "disabled:opacity-50 disabled:bg-gray-50"
        )}
      >
        {props.placeholder && <option value="">{props.placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );
}
