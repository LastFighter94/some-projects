import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { AgGridReact } from "ag-grid-react";
import type {
  BodyScrollEndEvent,
  BodyScrollEvent,
  ColDef,
  GridApi,
  GridReadyEvent,
  RowClassParams,
  RowClickedEvent,
  RowSelectionOptions,
  SortChangedEvent,
} from "ag-grid-community";
import "@/shared/lib/ag-grid/register-modules";

import { Input } from "@/shared/ui/kit/input";
import { Button } from "@/shared/ui/kit/button/button";
import { TablePagination } from "@/shared/ui/table-pagination/table-pagination";
import { FilterDropdown } from "@/shared/ui/table-filters/filter-dropdown";
import { Search as SearchIcon, ListFilterIcon, RefreshCcw } from "lucide-react";
import { getErrorMessage } from "@/shared/lib/get-error-message";
import { useNotifyStore } from "@/shared/model/notify.store";
import type { FilterField, FiltersState } from "@/shared/ui/table-filters/types";
import { cn } from "@/shared/lib/utils";
import { useDebouncedValue } from "@/shared/lib/hooks/use-debounced-value";
import { monitoringSelectionColumnDef } from "@/shared/lib/ag-grid/selection-column-def";
import { pbnTheme } from "@/shared/lib/ag-grid/theme";
import { GridLoadingOverlay, GridNoRowsOverlay } from "@/shared/lib/ag-grid/overlays";

type WithPagination = { total: number };

export type ServerTableHandle<TRow> = {
  reload: () => void;
  getSelectedRows: () => TRow[];
  clearSelection: () => void;
  exportCsv: (fileName?: string) => void;
};

type BaseProps<TRow, TFilters extends FiltersState, TApiItem, TApiData extends WithPagination> = {
  // server / data
  fetcher: (params: TFilters & Partial<{ limit: number; offset: number }>) => Promise<TApiData>;
  getItems: (data: TApiData) => TApiItem[] | null | undefined;
  mapRows: (items: TApiItem[]) => TRow[];

  // state из стора/хуков
  filters: TFilters;
  defaultFilters?: TFilters;
  setFilters: (patch: Partial<TFilters>) => void;
  onResetFilters?: () => void;

  page: number;
  setPage: (page: number) => void;

  pageSize: number;
  offset: number;

  total: number;
  setTotal: (total: number) => void;
  setInitialTotalOnce?: (initialTotal: number) => void;

  // ui config
  filterFields?: FilterField<keyof TFilters & string>[];
  searchKey?: keyof TFilters & string;
  processSearch?: (raw: string | undefined) => Partial<TFilters>;
  debounceMs?: number;
  hideSearch?: boolean;
  hideFilters?: boolean;

  // ag-grid
  columnDefs: ColDef<TRow>[];
  defaultColDef?: ColDef<TRow>;
  headerHeight?: number;
  rowHeight?: number;
  rowClick?: (row: TRow, e: RowClickedEvent<TRow>) => void;

  /** Серверная сортировка: colId → имя поля API. */
  onSortChanged?: (sortBy: string | undefined, sortOrder: "asc" | "desc" | undefined) => void;

  // pagination toggle
  isPaginationEnabled?: boolean;

  // optional UI slots
  titleLeftSlot?: ReactNode;
  rightSlot?: ReactNode;
  className?: string;
  headerClassName?: string;

  /** Множественный выбор чекбоксами (без выбора кликом по строке). */
  enableRowSelection?: boolean;
  isRowSelectable?: (row: TRow) => boolean;
  getRowIdFromRow?: (row: TRow) => string;
  onRowSelectionCountChange?: (count: number) => void;

  /** CSS-класс строки в зависимости от данных. */
  getRowClass?: (params: RowClassParams<TRow>) => string | string[] | undefined;

  /** Имя файла для CSV-экспорта (без расширения). */
  csvFileName?: string;

  /** Уникальный фрагмент queryKey (разные fetcher при одинаковых filters+pagination). */
  queryScope?: string;

  /** Сохранённая позиция вертикального скролла грида (px). При значении > 0 будет восстановлена после рендера первых строк. */
  scrollTop?: number;
  /** Колбэк сохранения позиции скролла в стор. Вызывается на onBodyScrollEnd и на unmount. */
  setScrollTop?: (n: number) => void;
};

function asString(v: unknown): string | undefined {
  return typeof v === "string" ? v : undefined;
}

function ServerTableInner<
  TRow,
  TFilters extends FiltersState,
  TApiItem,
  TApiData extends WithPagination,
>(
  {
    fetcher,
    getItems,
    mapRows,
    filters,
    defaultFilters,
    setFilters,
    page,
    setPage,
    pageSize,
    offset,
    total,
    setTotal,
    setInitialTotalOnce,
    filterFields,
    searchKey,
    processSearch,
    debounceMs = 250,
    hideSearch = false,
    hideFilters = false,
    columnDefs,
    defaultColDef,
    headerHeight = 48,
    rowHeight = 43,
    titleLeftSlot,
    rightSlot,
    className,
    rowClick,
    onResetFilters,
    isPaginationEnabled = true,
    headerClassName,
    enableRowSelection = false,
    isRowSelectable,
    getRowIdFromRow,
    onRowSelectionCountChange,
    onSortChanged: onSortChangedProp,
    getRowClass,
    csvFileName = "export",
    queryScope = "default",
    scrollTop,
    setScrollTop,
  }: BaseProps<TRow, TFilters, TApiItem, TApiData>,
  ref: React.ForwardedRef<ServerTableHandle<TRow>>,
) {
  const [reloadSeq, setReloadSeq] = useState(0);
  const reload = useCallback(() => setReloadSeq((x) => x + 1), []);

  const gridApiRef = useRef<GridApi<TRow> | null>(null);
  const gridHostRef = useRef<HTMLDivElement | null>(null);

  /* Сохранённая на момент маунта позиция — используется только для одноразового восстановления. */
  const initialScrollTopRef = useRef<number>(scrollTop ?? 0);
  const liveScrollTopRef = useRef<number>(scrollTop ?? 0);
  const setScrollTopRef = useRef(setScrollTop);
  useEffect(() => {
    setScrollTopRef.current = setScrollTop;
  }, [setScrollTop]);

  const getViewportEl = useCallback((): HTMLElement | null => {
    return (gridHostRef.current?.querySelector(".ag-body-viewport") as HTMLElement | null) ?? null;
  }, []);

  /* Флашим текущую позицию в стор при размонтировании.
     Используем ref, заполняемый из onBodyScroll, т.к. grid API может быть уже уничтожен
     к моменту cleanup (effect cleanup детей запускается до effect cleanup родителя). */
  useEffect(() => {
    return () => {
      const top = liveScrollTopRef.current;
      if (top > 0) setScrollTopRef.current?.(top);
    };
  }, []);

  const handleBodyScroll = useCallback((e: BodyScrollEvent<TRow>) => {
    if (e.direction !== "vertical") return;
    if (typeof e.top === "number") liveScrollTopRef.current = e.top;
  }, []);

  const handleBodyScrollEnd = useCallback((e: BodyScrollEndEvent<TRow>) => {
    if (e.direction !== "vertical") return;
    if (typeof e.top === "number") {
      liveScrollTopRef.current = e.top;
      setScrollTopRef.current?.(e.top);
    }
  }, []);

  /* Применяем сохранённую позицию через DOM (надёжнее, чем ensureIndexVisible:
     не зависит от высоты строк и работает при ещё неготовом виртуализаторе).
     Делаем несколько попыток через rAF, потому что на странице All Database
     CommonStatistics догружается асинхронно и меняет высоту viewport уже после
     firstDataRendered, из-за чего первая попытка может клампиться к 0. */
  const restoreAttemptedRef = useRef(false);
  const restoreScroll = useCallback(() => {
    if (restoreAttemptedRef.current) return;
    const target = initialScrollTopRef.current;
    if (target <= 0) {
      restoreAttemptedRef.current = true;
      return;
    }
    let attempts = 0;
    const tryApply = () => {
      attempts += 1;
      const vp = getViewportEl();
      if (vp && vp.scrollHeight > vp.clientHeight) {
        vp.scrollTop = target;
        liveScrollTopRef.current = vp.scrollTop;
        if (Math.abs(vp.scrollTop - target) < 1) {
          restoreAttemptedRef.current = true;
          return;
        }
      }
      if (attempts < 20) {
        requestAnimationFrame(tryApply);
      } else {
        restoreAttemptedRef.current = true;
      }
    };
    requestAnimationFrame(tryApply);
  }, [getViewportEl]);

  const handleFirstDataRendered = useCallback(() => {
    restoreScroll();
  }, [restoreScroll]);

  const handleGridReady = useCallback((e: GridReadyEvent<TRow>) => {
    gridApiRef.current = e.api;
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      reload,
      getSelectedRows: () => gridApiRef.current?.getSelectedRows() ?? [],
      clearSelection: () => gridApiRef.current?.deselectAll(),
      exportCsv: (fileName) =>
        gridApiRef.current?.exportDataAsCsv({ fileName: fileName ?? csvFileName }),
    }),
    [reload, csvFileName],
  );

  const effectiveSearchKey = (searchKey ?? "search") as keyof TFilters & string;
  const appliedSearch = asString(filters[effectiveSearchKey]) ?? "";
  const [draftSearch, setDraftSearch] = useState(appliedSearch);

  const limit = pageSize;
  const requestParams = useMemo(
    () =>
      isPaginationEnabled
        ? ({ ...filters, limit, offset } as TFilters & { limit: number; offset: number })
        : ({ ...filters } as TFilters),
    [filters, limit, offset, isPaginationEnabled],
  );
  const debouncedRequestParams = useDebouncedValue(requestParams, debounceMs);

  const mergedDefaultColDef = useMemo<ColDef<TRow>>(
    () => ({
      resizable: true,
      sortable: true,
      cellClass: "ag-cell-vcenter",
      /* Показывать тултип для длинных строковых значений */
      tooltipValueGetter: (p) =>
        typeof p.value === "string" && p.value.length > 28 ? p.value : undefined,
      ...(defaultColDef ?? {}),
    }),
    [defaultColDef],
  );

  const rowSelection = useMemo((): RowSelectionOptions<TRow> | undefined => {
    if (!enableRowSelection) return undefined;
    return {
      mode: "multiRow",
      checkboxes: true,
      enableClickSelection: false,
      headerCheckbox: true,
      selectAll: "currentPage",
      hideDisabledCheckboxes: true,
      isRowSelectable: isRowSelectable
        ? (node) => node.data != null && isRowSelectable(node.data)
        : () => true,
    };
  }, [enableRowSelection, isRowSelectable]);

  const resolvedGetRowId = useMemo(() => {
    if (!enableRowSelection) return undefined;
    const getter =
      getRowIdFromRow ?? ((row: TRow) => String((row as unknown as { id: number | string }).id));
    return (params: { data: TRow | undefined }) => getter(params.data as TRow);
  }, [enableRowSelection, getRowIdFromRow]);

  const query = useQuery({
    queryKey: ["server-table", queryScope, debouncedRequestParams, reloadSeq],
    queryFn: () => fetcher(debouncedRequestParams),
    placeholderData: keepPreviousData,
  });

  const rows = useMemo(() => {
    if (!query.data) return [];
    const items = getItems(query.data) ?? [];
    return mapRows(items as TApiItem[]);
  }, [query.data, getItems, mapRows]);

  /* Бэкап-триггер восстановления скролла: вызываем restoreScroll, когда строки
     впервые становятся непустыми. Сам restoreScroll идемпотентен (см. restoreAttemptedRef). */
  useEffect(() => {
    if (!setScrollTop) return;
    if (rows.length > 0) restoreScroll();
  }, [rows.length, restoreScroll, setScrollTop]);

  const isLoading = query.isPending || query.isFetching;

  useEffect(() => {
    if (!query.data) return;
    setTotal(query.data.total);
    setInitialTotalOnce?.(query.data.total);
  }, [query.data, setTotal, setInitialTotalOnce]);

  useEffect(() => {
    if (!query.error) return;
    const msg = getErrorMessage(query.error);
    useNotifyStore.getState().show({
      type: "error",
      title: "Error",
      message: msg,
    });
  }, [query.error, query.errorUpdatedAt]);

  useEffect(() => {
    setDraftSearch(appliedSearch);
  }, [appliedSearch]);

  const handleSortChanged = useCallback(
    (e: SortChangedEvent<TRow>) => {
      if (!onSortChangedProp) return;
      const sorted = e.api.getColumnState().filter((c) => c.sort != null);
      if (sorted.length === 0) {
        onSortChangedProp(undefined, undefined);
      } else {
        const col = sorted[0];
        onSortChangedProp(col.colId ?? undefined, col.sort as "asc" | "desc" | undefined);
      }
    },
    [onSortChangedProp],
  );

  return (
    <div className="flex min-h-0 w-full min-w-0 flex-1 flex-col gap-3">
      <div
        className={["flex min-h-0 flex-1 flex-col rounded-2xl bg-card", className]
          .filter(Boolean)
          .join(" ")}
      >
        {/* Toolbar */}
        <div
          className={cn(
            "flex items-center gap-3 rounded-t-2xl border-1 border-black/25 border-b-0 px-4 py-3",
            headerClassName,
          )}
        >
          {titleLeftSlot}

          {!hideSearch ? (
            <div
              className={cn(
                "flex flex-1 items-center rounded-sm border border-black/25 h-[42px] px-3",
              )}
            >
              <SearchIcon className="h-4 w-4 shrink-0 text-muted-foreground" />

              <Input
                value={draftSearch}
                onChange={(e) => setDraftSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    const next = draftSearch.trim() || undefined;
                    setPage(1);
                    if (processSearch) {
                      setFilters({ ...filters, ...processSearch(next) } as Partial<TFilters>);
                    } else {
                      setFilters({ ...filters, [effectiveSearchKey]: next } as Partial<TFilters>);
                    }
                  }
                }}
                placeholder="Search"
                className="ml-2 h-full flex-1 border-0 bg-transparent p-0 text-[14px] shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
              />

              <Button
                variant="outline"
                className="ml-3 h-[26px] w-[68px] px-0 text-[14px] rounded-sm"
                onClick={() => {
                  const next = draftSearch.trim() || undefined;
                  setPage(1);
                  if (processSearch) {
                    setFilters({ ...filters, ...processSearch(next) } as Partial<TFilters>);
                  } else {
                    setFilters({ ...filters, [effectiveSearchKey]: next } as Partial<TFilters>);
                  }
                }}
              >
                Find
              </Button>
            </div>
          ) : null}

          <Button
            variant="outline"
            className="h-10.5 w-10.5 px-0 bg-white border-black/25 rounded-sm"
            aria-label="Refresh"
            onClick={reload}
            disabled={isLoading}
          >
            <RefreshCcw className={isLoading ? "animate-spin [animation-direction:reverse]" : ""} />
          </Button>

          {!hideFilters && filterFields?.length ? (
            <FilterDropdown
              defaultValue={defaultFilters}
              fields={filterFields}
              value={filters}
              onChange={setFilters}
              trigger={
                <Button
                  variant="outline"
                  className="h-10.5 w-10.5 px-0 bg-white border-black/25 rounded-sm"
                  aria-label="Filter"
                >
                  <ListFilterIcon className="h-4 w-4" />
                </Button>
              }
              onReset={onResetFilters}
            />
          ) : null}

          {rightSlot}
        </div>

        {/* Grid */}
        <div className="flex-1 min-h-0" ref={gridHostRef}>
          <AgGridReact<TRow>
            theme={pbnTheme}
            rowData={rows}
            columnDefs={columnDefs}
            defaultColDef={mergedDefaultColDef}
            headerHeight={headerHeight}
            rowHeight={rowHeight}
            animateRows={false}
            suppressCellFocus={true}
            loading={isLoading}
            rowSelection={rowSelection}
            getRowId={resolvedGetRowId}
            onGridReady={handleGridReady}
            onSelectionChanged={
              onRowSelectionCountChange
                ? (e) => onRowSelectionCountChange(e.api.getSelectedRows().length)
                : undefined
            }
            selectionColumnDef={enableRowSelection ? monitoringSelectionColumnDef : undefined}
            onRowClicked={(e) => {
              const row = e.data;
              if (!row) return;
              rowClick?.(row, e);
            }}
            onSortChanged={onSortChangedProp ? handleSortChanged : undefined}
            onBodyScroll={setScrollTop ? handleBodyScroll : undefined}
            onBodyScrollEnd={setScrollTop ? handleBodyScrollEnd : undefined}
            onFirstDataRendered={setScrollTop ? handleFirstDataRendered : undefined}
            autoSizeStrategy={{ type: "fitGridWidth", defaultMinWidth: 90 }}
            getRowClass={getRowClass}
            tooltipShowDelay={400}
            enableCellTextSelection={true}
            ensureDomOrder={true}
            loadingOverlayComponent={GridLoadingOverlay}
            noRowsOverlayComponent={GridNoRowsOverlay}
          />
        </div>
      </div>

      {isPaginationEnabled ? (
        <TablePagination page={page} pageSize={pageSize} total={total} onPageChange={setPage} />
      ) : null}
    </div>
  );
}

export const ServerTable = forwardRef(ServerTableInner) as <
  TRow,
  TFilters extends FiltersState,
  TApiItem,
  TApiData extends WithPagination,
>(
  props: BaseProps<TRow, TFilters, TApiItem, TApiData> & {
    ref?: React.Ref<ServerTableHandle<TRow>>;
  },
) => React.ReactElement;
