import { FilterSelect } from "@/components/ui/list-filters/filter-select";
import { ToolbarSearchInput } from "@/components/ui/list-filters/toolbar-search-input";

export function PwaToolbar({
  query,
  onQuery,
  status,
  onStatus,
  tag,
  onTag,
  tags,
}: {
  query: string;
  onQuery: (v: string) => void;
  status: string;
  onStatus: (v: string) => void;
  tag: string;
  onTag: (v: string) => void;
  tags: string[];
}) {
  return (
    <div className="flex items-center gap-3">
      <ToolbarSearchInput
        value={query}
        onChange={onQuery}
        className="flex-1"
        inputClassName="h-9"
      />
      <FilterSelect
        value={status}
        onValueChange={onStatus}
        placeholder="Статусы"
        className="h-9 w-[150px]"
        options={[
          { value: "all", label: "Все статусы" },
          { value: "active", label: "Активна" },
          { value: "draft", label: "Копия" },
          { value: "disabled", label: "Не активна" },
        ]}
      />
      <FilterSelect
        placeholder="Шаблоны"
        className="h-9 w-[150px]"
        options={[
          { value: "all", label: "Все шаблоны" },
          { value: "default", label: "Default" },
        ]}
      />
      <FilterSelect
        value={tag}
        onValueChange={onTag}
        placeholder="Теги"
        className="h-9 w-[150px]"
        options={[
          { value: "all", label: "Все теги" },
          ...tags.map((t) => ({ value: t, label: t })),
        ]}
      />
    </div>
  );
}
