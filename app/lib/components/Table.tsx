import { useStateStore } from "@json-render/react";
import { Loader2 } from "lucide-react";

export function Table({
  props,
  emit,
}: {
  props: {
    columns: Array<{ key: string; label: string; width?: string | null }>;
    items?: Array<Record<string, unknown>>;
    loading?: boolean | null;
    emptyText?: string | null;
    showActions?: boolean | null;
  };
  emit: (event: string) => void;
}) {
  const store = useStateStore();
  const items = Array.isArray(props.items) ? props.items : [];
  const columns = Array.isArray(props.columns) ? props.columns : [];

  if (props.loading) {
    return (
      <div className="flex items-center justify-center gap-2 py-12 text-gray-400">
        <Loader2 className="w-5 h-5 animate-spin" />
        <span className="text-sm">加载中…</span>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400 text-sm">
        {props.emptyText ?? "暂无数据"}
      </div>
    );
  }

  const handleRowAction = (item: Record<string, unknown>, event: string) => {
    store.set("/selectedItem", item);
    store.set("/selectedId", item.id as string);
    emit(event);
  };

  return (
    <div className="overflow-x-auto border border-gray-200 rounded-xl">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className="px-4 py-3 text-left font-medium text-gray-600"
                style={col.width ? { width: col.width } : undefined}
              >
                {col.label}
              </th>
            ))}
            {props.showActions !== false && (
              <th className="px-4 py-3 text-right font-medium text-gray-600 w-28">操作</th>
            )}
          </tr>
        </thead>
        <tbody>
          {items.map((item, idx) => (
            <tr
              key={(item.id as string) ?? idx}
              className="border-b border-gray-100 last:border-0 hover:bg-gray-50/50 transition-colors cursor-pointer"
              onClick={() => handleRowAction(item, "rowClick")}
            >
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-3 text-gray-700">
                  {String(item[col.key] ?? "")}
                </td>
              ))}
              {props.showActions !== false && (
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-3">
                    <button
                      onClick={(e) => { e.stopPropagation(); handleRowAction(item, "edit"); }}
                      className="text-indigo-600 hover:text-indigo-800 text-xs font-medium"
                    >
                      编辑
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleRowAction(item, "delete"); }}
                      className="text-red-500 hover:text-red-700 text-xs font-medium"
                    >
                      删除
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
