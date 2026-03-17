import type { SetState } from "@json-render/react";
import { setByPath, getByPath } from "@json-render/core";
import pb from "../pocketbase";

function stateUpdate(setState: SetState, updates: Record<string, unknown>) {
  setState((prev) => {
    const next = structuredClone(prev);
    for (const [path, val] of Object.entries(updates)) {
      setByPath(next, path, val);
    }
    return next;
  });
}

type AnyParams = Record<string, unknown> | undefined;

export async function pbListAction(params: AnyParams, setState: SetState, _state: Record<string, unknown>) {
  const p = params ?? {};
  const collection = p.collection as string;
  const page = (p.page as number) ?? 1;
  const perPage = (p.perPage as number) ?? 20;
  const sort = p.sort as string | undefined;
  const filter = p.filter as string | undefined;
  const expand = p.expand as string | undefined;
  const statePath = (p.statePath as string) ?? "/data";

  stateUpdate(setState, { [`${statePath}/loading`]: true, [`${statePath}/error`]: null });
  try {
    const result = await pb.collection(collection).getList(page, perPage, {
      sort, filter, expand,
    });
    stateUpdate(setState, {
      [`${statePath}/items`]: result.items,
      [`${statePath}/page`]: result.page,
      [`${statePath}/perPage`]: result.perPage,
      [`${statePath}/totalItems`]: result.totalItems,
      [`${statePath}/totalPages`]: result.totalPages,
      [`${statePath}/loading`]: false,
      [`${statePath}/error`]: null,
    });
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "请求失败";
    stateUpdate(setState, { [`${statePath}/loading`]: false, [`${statePath}/error`]: msg });
  }
}

export async function pbViewAction(params: AnyParams, setState: SetState) {
  const p = params ?? {};
  const collection = p.collection as string;
  const id = p.id as string;
  const expand = p.expand as string | undefined;
  const statePath = (p.statePath as string) ?? "/record";

  stateUpdate(setState, { [`${statePath}/loading`]: true, [`${statePath}/error`]: null });
  try {
    const record = await pb.collection(collection).getOne(id, { expand });
    stateUpdate(setState, {
      [statePath]: { ...record, loading: false, error: null },
    });
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "请求失败";
    stateUpdate(setState, { [`${statePath}/loading`]: false, [`${statePath}/error`]: msg });
  }
}

export async function pbCreateAction(params: AnyParams, setState: SetState, state: Record<string, unknown>) {
  const p = params ?? {};
  const collection = p.collection as string;
  const data = (p.data as Record<string, unknown>) ?? {};
  const refreshList = p.refreshList !== false;
  const listStatePath = (p.listStatePath as string) ?? "/data";

  try {
    await pb.collection(collection).create(data);
    if (refreshList) {
      const currentPage = (getByPath(state, `${listStatePath}/page`) as number) ?? 1;
      const perPage = (getByPath(state, `${listStatePath}/perPage`) as number) ?? 20;
      await pbListAction({ collection, page: currentPage, perPage, statePath: listStatePath }, setState, state);
    }
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "创建失败";
    stateUpdate(setState, { [`${listStatePath}/error`]: msg });
  }
}

export async function pbUpdateAction(params: AnyParams, setState: SetState, state: Record<string, unknown>) {
  const p = params ?? {};
  const collection = p.collection as string;
  const id = p.id as string;
  const data = (p.data as Record<string, unknown>) ?? {};
  const refreshList = p.refreshList !== false;
  const listStatePath = (p.listStatePath as string) ?? "/data";

  try {
    await pb.collection(collection).update(id, data);
    if (refreshList) {
      const currentPage = (getByPath(state, `${listStatePath}/page`) as number) ?? 1;
      const perPage = (getByPath(state, `${listStatePath}/perPage`) as number) ?? 20;
      await pbListAction({ collection, page: currentPage, perPage, statePath: listStatePath }, setState, state);
    }
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "更新失败";
    stateUpdate(setState, { [`${listStatePath}/error`]: msg });
  }
}

export async function pbDeleteAction(params: AnyParams, setState: SetState, state: Record<string, unknown>) {
  const p = params ?? {};
  const collection = p.collection as string;
  const id = p.id as string;
  const refreshList = p.refreshList !== false;
  const listStatePath = (p.listStatePath as string) ?? "/data";

  try {
    await pb.collection(collection).delete(id);
    if (refreshList) {
      const currentPage = (getByPath(state, `${listStatePath}/page`) as number) ?? 1;
      const perPage = (getByPath(state, `${listStatePath}/perPage`) as number) ?? 20;
      await pbListAction({ collection, page: currentPage, perPage, statePath: listStatePath }, setState, state);
    }
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "删除失败";
    stateUpdate(setState, { [`${listStatePath}/error`]: msg });
  }
}
