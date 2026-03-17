"use client";

import { useState, useCallback, useEffect, useMemo } from "react";
import { Renderer, JSONUIProvider, createStateStore } from "@json-render/react";
import type { Spec } from "@json-render/react";
import { registry, actionHandlersFactory } from "../registry";
import pb from "../pocketbase";
import { Database, Plus, RefreshCw, X, Settings, ArrowLeft } from "lucide-react";
import Link from "next/link";

function buildListSpec(collection: string): Spec {
  return {
    root: "root",
    elements: {
      root: {
        type: "Stack",
        props: { direction: "col", gap: "md" },
        children: ["toolbar", "table", "pager"],
      },
      toolbar: {
        type: "Stack",
        props: { direction: "row", gap: "sm", align: "center" },
        children: ["search-input", "search-btn"],
      },
      "search-input": {
        type: "TextInput",
        props: {
          value: { $bindState: "/search" } as unknown as string,
          placeholder: `搜索 ${collection}…`,
          type: "search",
        },
        on: {
          submit: {
            action: "pb_list",
            params: {
              collection,
              filter: { $template: `title~'\${/search}'` } as unknown as string,
              statePath: "/data",
            },
          },
        },
        children: [],
      },
      "search-btn": {
        type: "Button",
        props: { label: "搜索", variant: "primary", size: "sm", icon: "🔍" },
        on: {
          press: {
            action: "pb_list",
            params: {
              collection,
              filter: { $template: `title~'\${/search}'` } as unknown as string,
              statePath: "/data",
            },
          },
        },
        children: [],
      },
      table: {
        type: "Table",
        props: {
          columns: [
            { key: "id", label: "ID", width: "220px" },
            { key: "collectionName", label: "Collection" },
            { key: "created", label: "创建时间" },
            { key: "updated", label: "更新时间" },
          ],
          items: { $state: "/data/items" } as unknown as Array<Record<string, unknown>>,
          loading: { $state: "/data/loading" } as unknown as boolean,
          emptyText: "暂无记录，请确认 PocketBase 已启动且 collection 存在",
        },
        on: {
          delete: {
            action: "pb_delete",
            params: {
              collection,
              id: { $state: "/selectedId" } as unknown as string,
              listStatePath: "/data",
            },
          },
          edit: {
            action: "setState",
            params: { statePath: "/editMode", value: true },
          },
        },
        children: [],
      },
      pager: {
        type: "Pagination",
        props: {
          page: { $state: "/data/page" } as unknown as number,
          totalPages: { $state: "/data/totalPages" } as unknown as number,
          totalItems: { $state: "/data/totalItems" } as unknown as number,
        },
        on: {
          change: {
            action: "pb_list",
            params: {
              collection,
              page: { $state: "/paginationTarget" } as unknown as number,
              statePath: "/data",
            },
          },
        },
        children: [],
      },
    },
  };
}

interface CollectionField {
  name: string;
  type: string;
}

export function PocketBaseManager() {
  const [collection, setCollection] = useState("");
  const [collections, setCollections] = useState<string[]>([]);
  const [fields, setFields] = useState<CollectionField[]>([]);
  const [activeSpec, setActiveSpec] = useState<Spec | null>(null);
  const [store] = useState(() =>
    createStateStore({
      data: { items: [], page: 1, perPage: 20, totalItems: 0, totalPages: 0, loading: false, error: null },
      search: "",
      selectedId: "",
      selectedItem: {},
      editMode: false,
      paginationTarget: 1,
      form: {} as Record<string, unknown>,
    }),
  );
  const actionHandlers = useMemo(() => {
    const setStateBridge = (updater: (prev: Record<string, unknown>) => Record<string, unknown>) => {
      const prev = store.getSnapshot();
      const next = updater(prev);
      if (prev === next) return;
      const allKeys = new Set([...Object.keys(prev), ...Object.keys(next)]);
      for (const key of allKeys) {
        if (prev[key] !== next[key]) {
          store.set(`/${key}`, next[key]);
        }
      }
    };
    return actionHandlersFactory(() => setStateBridge, () => store.getSnapshot());
  }, [store]);
  const [showCreate, setShowCreate] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [connected, setConnected] = useState<boolean | null>(null);

  useEffect(() => {
    pb.health
      .check()
      .then(() => {
        setConnected(true);
        return pb.collections.getFullList();
      })
      .then((cols) => {
        const names = cols
          .map((c) => c.name)
          .filter((n) => !n.startsWith("_"));
        setCollections(names);
        if (names.length > 0 && !collection) {
          setCollection(names[0]);
        }
      })
      .catch(() => {
        setConnected(false);
      });
  }, [collection]);

  useEffect(() => {
    if (!collection) return;
    pb.collections
      .getOne(collection)
      .then((col) => {
        const f = (col.fields as Array<{ name: string; type: string }>) ?? [];
        setFields(f.filter((field) => !field.name.startsWith("_")));
      })
      .catch(() => setFields([]));
  }, [collection]);

  const loadData = useCallback(() => {
    if (!collection) return;
    const spec = buildListSpec(collection);
    if (fields.length > 0) {
      const tableEl = spec.elements.table;
      const dynamicCols = fields.slice(0, 6).map((f) => ({
        key: f.name,
        label: f.name,
      }));
      (tableEl.props as Record<string, unknown>).columns = [
        { key: "id", label: "ID", width: "180px" },
        ...dynamicCols,
        { key: "created", label: "创建时间" },
      ];
    }
    setActiveSpec(spec);
    store.set("/data", {
      items: [],
      page: 1,
      perPage: 20,
      totalItems: 0,
      totalPages: 0,
      loading: true,
      error: null,
    });
    store.set("/search", "");
    pb.collection(collection)
      .getList(1, 20, { sort: "-created" })
      .then((result) => {
        store.set("/data", {
          items: result.items,
          page: result.page,
          perPage: result.perPage,
          totalItems: result.totalItems,
          totalPages: result.totalPages,
          loading: false,
          error: null,
        });
      })
      .catch((e) => {
        store.set("/data/loading", false);
        store.set("/data/error", e.message);
      });
  }, [collection, fields, store]);

  useEffect(() => {
    if (collection && fields.length >= 0 && connected) {
      loadData();
    }
  }, [collection, fields, connected, loadData]);

  useEffect(() => {
    const unsub = store.subscribe(() => {
      const s = store.getSnapshot();
      if (s.editMode) {
        store.set("/editMode", false);
        const item = s.selectedItem as Record<string, unknown>;
        if (item?.id) {
          const fd: Record<string, string> = {};
          fields.forEach((f) => {
            fd[f.name] = String(item[f.name] ?? "");
          });
          setFormData(fd);
          setShowEdit(true);
        }
      }
    });
    return unsub;
  }, [store, fields]);

  const handleCreate = async () => {
    if (!collection) return;
    setError(null);
    try {
      await pb.collection(collection).create(formData);
      setShowCreate(false);
      setFormData({});
      loadData();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "创建失败");
    }
  };

  const handleUpdate = async () => {
    const id = store.getSnapshot().selectedId as string;
    if (!collection || !id) return;
    setError(null);
    try {
      await pb.collection(collection).update(id, formData);
      setShowEdit(false);
      setFormData({});
      loadData();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "更新失败");
    }
  };

  if (connected === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex items-center gap-3 text-gray-500">
          <RefreshCw className="w-5 h-5 animate-spin" />
          <span>连接 PocketBase…</span>
        </div>
      </div>
    );
  }

  if (connected === false) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 max-w-md text-center">
          <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Database className="w-6 h-6 text-red-400" />
          </div>
          <h2 className="text-lg font-semibold text-gray-900 mb-2">无法连接 PocketBase</h2>
          <p className="text-sm text-gray-500 mb-4">
            请确保 PocketBase 已在{" "}
            <code className="px-1.5 py-0.5 bg-gray-100 rounded text-xs font-mono">
              {process.env.NEXT_PUBLIC_POCKETBASE_URL || "http://127.0.0.1:8090"}
            </code>{" "}
            运行
          </p>
          <pre className="text-left bg-gray-50 rounded-lg p-3 text-xs text-gray-600 mb-4">
            {`# 下载并启动 PocketBase\n./pocketbase serve`}
          </pre>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors cursor-pointer"
          >
            重试连接
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-gray-400 hover:text-gray-600 transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <Database className="w-5 h-5 text-indigo-600" />
            <h1 className="text-base font-semibold text-gray-900">PocketBase Data Manager</h1>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={collection}
              onChange={(e) => setCollection(e.target.value)}
              className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {collections.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <button
              onClick={() => {
                setFormData({});
                setError(null);
                setShowCreate(true);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              新建
            </button>
            <button
              onClick={loadData}
              className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
              title="刷新"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <a
              href={`${process.env.NEXT_PUBLIC_POCKETBASE_URL || "http://127.0.0.1:8090"}/_/`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              title="PocketBase Dashboard"
            >
              <Settings className="w-4 h-4" />
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-6">
        {activeSpec && (
          <JSONUIProvider registry={registry} store={store} handlers={actionHandlers}>
            <Renderer spec={activeSpec} registry={registry} />
          </JSONUIProvider>
        )}
      </main>

      {showCreate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm"
          onClick={() => setShowCreate(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-xl border border-gray-200 w-full max-w-lg p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">新建记录 - {collection}</h2>
              <button
                onClick={() => setShowCreate(false)}
                className="p-1 text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {error && (
              <div className="mb-3 text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">
                {error}
              </div>
            )}
            <div className="flex flex-col gap-3 max-h-[60vh] overflow-y-auto">
              {fields.map((f) => (
                <div key={f.name} className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-gray-700">
                    {f.name} <span className="text-gray-400 text-xs">({f.type})</span>
                  </label>
                  <input
                    type={f.type === "number" ? "number" : "text"}
                    value={formData[f.name] ?? ""}
                    onChange={(e) => setFormData({ ...formData, [f.name]: e.target.value })}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder={`输入 ${f.name}`}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-gray-100">
              <button
                onClick={() => setShowCreate(false)}
                className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
              >
                取消
              </button>
              <button
                onClick={handleCreate}
                className="px-4 py-2 text-sm bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors cursor-pointer"
              >
                创建
              </button>
            </div>
          </div>
        </div>
      )}

      {showEdit && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm"
          onClick={() => setShowEdit(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-xl border border-gray-200 w-full max-w-lg p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">编辑记录 - {collection}</h2>
              <button
                onClick={() => setShowEdit(false)}
                className="p-1 text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {error && (
              <div className="mb-3 text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">
                {error}
              </div>
            )}
            <div className="flex flex-col gap-3 max-h-[60vh] overflow-y-auto">
              {fields.map((f) => (
                <div key={f.name} className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-gray-700">
                    {f.name} <span className="text-gray-400 text-xs">({f.type})</span>
                  </label>
                  <input
                    type={f.type === "number" ? "number" : "text"}
                    value={formData[f.name] ?? ""}
                    onChange={(e) => setFormData({ ...formData, [f.name]: e.target.value })}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder={`输入 ${f.name}`}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-gray-100">
              <button
                onClick={() => setShowEdit(false)}
                className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
              >
                取消
              </button>
              <button
                onClick={handleUpdate}
                className="px-4 py-2 text-sm bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors cursor-pointer"
              >
                保存
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

