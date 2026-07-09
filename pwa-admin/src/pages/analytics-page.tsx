import * as React from "react";
import { Plus, Search } from "lucide-react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  OUTLINE_SEARCH_INPUT,
  PRIMARY_BTN,
} from "@/components/pwa/pwa-outline-btn";
import { AppPage } from "@/components/layout/AppPage";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ListTablePagination } from "@/components/ui/list-table";
import { PLAIN_TABLE_STYLES } from "@/components/ui/list-table/list-table-styles";
import { AnalyticsAddPixelModal } from "@/components/analytics/analytics-add-pixel-modal";
import { usePixelsStore } from "@/store/use-pixels-store";
import { createPixel } from "@/api/pixels";

export function AnalyticsPage() {
  const store = usePixelsStore();
  const [addPixelOpen, setAddPixelOpen] = React.useState(false);
  const searchTimer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const [searchQuery, setSearchQuery] = React.useState("");

  React.useEffect(() => {
    store.fetch();
    return () => clearTimeout(searchTimer.current);
  }, []);

  function handleSearch(q: string) {
    setSearchQuery(q);
    clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => {
      store.setFilters({ q });
      store.fetch();
    }, 300);
  }

  function handlePageChange(page: number) {
    store.setPage(page);
    store.fetch();
  }

  function handlePerPageChange(perPage: number) {
    store.setPerPage(perPage);
    store.fetch();
  }

  async function handleAddPixel(pixelId: string, token: string) {
    await createPixel({ pixel_id: pixelId, access_token: token });
    setAddPixelOpen(false);
    store.fetch();
  }

  return (
    <AppPage>
      <div className="flex items-start justify-between gap-4">
        <div
          role="heading"
          aria-level={1}
          className="text-2xl font-semibold tracking-tight text-foreground"
        >
          Пиксели
        </div>
        <button
          type="button"
          onClick={() => setAddPixelOpen(true)}
          className={PRIMARY_BTN}
        >
          <Plus />
          Добавить пиксель
        </button>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-3">
        <div className="relative max-w-[340px]">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3 -translate-y-1/2 text-[#737373] dark:text-[#737F8B]" />
          <Input
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Поиск"
            className={cn(OUTLINE_SEARCH_INPUT, "pl-8")}
          />
        </div>

        <div
          className={cn(
            PLAIN_TABLE_STYLES.wrapper,
            "flex min-h-0 flex-1 flex-col",
          )}
        >
          <div className="min-h-0 flex-1 overflow-y-auto">
            <Table>
              <TableHeader className={PLAIN_TABLE_STYLES.header}>
                <TableRow className={PLAIN_TABLE_STYLES.headerRow}>
                  <TableHead className={PLAIN_TABLE_STYLES.head}>
                    ID пикселя
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {store.loading ? (
                  <TableRow className="hover:bg-transparent">
                    <TableCell
                      className={cn(PLAIN_TABLE_STYLES.cell, "h-[200px] text-center")}
                    >
                      <Loader2 className="mx-auto size-5 animate-spin text-muted-foreground" />
                    </TableCell>
                  </TableRow>
                ) : store.error ? (
                  <TableRow className="hover:bg-transparent">
                    <TableCell
                      className={cn(PLAIN_TABLE_STYLES.cell, "h-[200px] text-center")}
                    >
                      <span className="text-sm text-destructive">
                        {store.error.message}
                      </span>
                    </TableCell>
                  </TableRow>
                ) : store.items.length === 0 ? (
                  <TableRow className="hover:bg-transparent">
                    <TableCell
                      className={cn(PLAIN_TABLE_STYLES.cell, "h-[200px] text-center")}
                    >
                      <span className={PLAIN_TABLE_STYLES.emptyText}>
                        Нет данных
                      </span>
                    </TableCell>
                  </TableRow>
                ) : (
                  store.items.map((pixel) => (
                    <TableRow key={pixel.id} className={PLAIN_TABLE_STYLES.bodyRow}>
                      <TableCell className={PLAIN_TABLE_STYLES.cell}>
                        {pixel.pixel_id}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>

        <ListTablePagination
          page={store.page}
          perPage={store.perPage}
          total={store.total}
          onPageChange={handlePageChange}
          onPerPageChange={handlePerPageChange}
          variant="plain"
        />
      </div>

      <AnalyticsAddPixelModal
        open={addPixelOpen}
        onOpenChange={setAddPixelOpen}
        onAdd={handleAddPixel}
      />
    </AppPage>
  );
}