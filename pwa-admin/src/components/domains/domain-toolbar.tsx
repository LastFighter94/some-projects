import { FilterSelect } from "@/components/ui/list-filters/filter-select";
import { ToolbarSearchInput } from "@/components/ui/list-filters/toolbar-search-input";

export function DomainToolbar({
  query,
  onQuery,
  status,
  onStatus,
  freeFilter,
  onFreeFilter,
}: {
  query: string;
  onQuery: (v: string) => void;
  status: string;
  onStatus: (v: string) => void;
  freeFilter: "all" | "free";
  onFreeFilter: (v: "all" | "free") => void;
}) {
  return (
    <div className="grid w-full min-w-0 grid-cols-1 gap-2 sm:grid-cols-2 xl:flex xl:flex-row xl:items-center xl:gap-2">
      <ToolbarSearchInput
        value={query}
        onChange={onQuery}
        className="sm:col-span-2 xl:col-span-1 xl:w-[200px]"
      />

      <FilterSelect
        value={status}
        onValueChange={onStatus}
        placeholder="Статус NS"
        className="xl:w-[150px]"
        options={[
          { value: "all", label: "Все статусы" },
          { value: "active", label: "Подключен" },
          { value: "pending_ns", label: "Ожидает NS" },
          { value: "error", label: "Ошибка" },
        ]}
      />

      <FilterSelect
        value={freeFilter}
        onValueChange={(v) => onFreeFilter(v as "all" | "free")}
        placeholder="Привязка к PWA"
        className="xl:w-[150px]"
        options={[
          { value: "all", label: "Все" },
          { value: "free", label: "Свободен" },
        ]}
      />
    </div>
  );
}
