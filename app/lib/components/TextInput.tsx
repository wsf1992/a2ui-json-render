import { useBoundProp } from "@json-render/react";
import { cn } from "@/lib/utils";

export function TextInput({
  props,
  bindings,
  emit,
}: {
  props: { value?: string; placeholder?: string | null; label?: string | null; type?: string | null; disabled?: boolean | null };
  bindings?: Record<string, string>;
  emit: (event: string) => void;
}) {
  const [value, setValue] = useBoundProp<string>(props.value, bindings?.value);
  return (
    <div className="flex flex-col gap-1.5">
      {props.label && (
        <label className="text-sm font-medium text-gray-700">{props.label}</label>
      )}
      <input
        type={(props.type ?? "text") as string}
        value={value ?? ""}
        placeholder={props.placeholder ?? ""}
        disabled={props.disabled ?? false}
        onChange={(e) => { setValue(e.target.value); emit("change"); }}
        onKeyDown={(e) => { if (e.key === "Enter") emit("submit"); }}
        className={cn(
          "px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white",
          "focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent",
          "disabled:opacity-50 disabled:bg-gray-50",
          "placeholder:text-gray-400"
        )}
      />
    </div>
  );
}
