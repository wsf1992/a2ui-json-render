import { useStateStore } from "@json-render/react";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function Pagination({
  props,
  emit,
}: {
  props: { page?: number; totalPages?: number; totalItems?: number };
  emit: (event: string) => void;
}) {
  const store = useStateStore();
  const page = props.page ?? 1;
  const totalPages = props.totalPages ?? 1;
  const totalItems = props.totalItems ?? 0;

  const goTo = (target: number) => {
    store.set("/paginationTarget", target);
    emit("change");
  };

  const pageNumbers: number[] = [];
  const maxVisible = 5;
  let start = Math.max(1, page - Math.floor(maxVisible / 2));
  const end = Math.min(totalPages, start + maxVisible - 1);
  start = Math.max(1, end - maxVisible + 1);
  for (let i = start; i <= end; i++) pageNumbers.push(i);

  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-gray-500">
        共 {totalItems} 条记录，第 {page}/{totalPages} 页
      </span>
      <div className="flex items-center gap-1">
        <button
          onClick={() => goTo(page - 1)}
          disabled={page <= 1}
          className={cn(
            "p-1.5 rounded-md border border-gray-200 text-gray-600 transition-colors",
            page <= 1 ? "opacity-40 cursor-not-allowed" : "hover:bg-gray-50 cursor-pointer"
          )}
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        {pageNumbers.map((n) => (
          <button
            key={n}
            onClick={() => goTo(n)}
            className={cn(
              "min-w-[32px] h-8 rounded-md text-sm font-medium transition-colors cursor-pointer",
              n === page
                ? "bg-indigo-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            )}
          >
            {n}
          </button>
        ))}
        <button
          onClick={() => goTo(page + 1)}
          disabled={page >= totalPages}
          className={cn(
            "p-1.5 rounded-md border border-gray-200 text-gray-600 transition-colors",
            page >= totalPages ? "opacity-40 cursor-not-allowed" : "hover:bg-gray-50 cursor-pointer"
          )}
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
