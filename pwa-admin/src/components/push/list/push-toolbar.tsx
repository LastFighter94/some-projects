import { FilterSelect } from "@/components/ui/list-filters/filter-select";
import { ToolbarSearchInput } from "@/components/ui/list-filters/toolbar-search-input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { CampaignStatus, CampaignType } from "@/api/campaigns";

export function PushToolbar({
  type,
  onType,
  status,
  onStatus,
  query,
  onQuery,
  tag,
  onTag,
  tags,
  country,
  onCountry,
  countries,
  datePreset,
  onDatePreset,
}: {
  type: CampaignType;
  onType: (v: CampaignType) => void;
  status: CampaignStatus | "all";
  onStatus: (v: CampaignStatus | "all") => void;
  query: string;
  onQuery: (v: string) => void;
  tag: string;
  onTag: (v: string) => void;
  tags: string[];
  country: string;
  onCountry: (v: string) => void;
  countries: { code: string; name: string }[];
  datePreset: string;
  onDatePreset: (v: string) => void;
}) {
  return (
    <div className="flex w-full min-w-0 flex-col gap-3 xl:flex-row xl:items-center">
      <Tabs
        value={type}
        onValueChange={(v) => onType(v as CampaignType)}
        className="w-full shrink-0 xl:w-auto"
      >
        <TabsList variant="pills" className="w-full xl:w-auto">
          <TabsTrigger value="oneshot" className="flex-1 xl:flex-none">
            Разовые
          </TabsTrigger>
          <TabsTrigger value="interval" className="flex-1 xl:flex-none">
            Интервальные
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="grid w-full min-w-0 grid-cols-1 gap-2 sm:grid-cols-2 xl:flex xl:ml-auto xl:w-auto xl:flex-row xl:items-center xl:gap-2">
        <ToolbarSearchInput
          value={query}
          onChange={onQuery}
          className="sm:col-span-2 xl:col-span-1 xl:w-[200px]"
        />

        <FilterSelect
          value={status}
          onValueChange={(v) => onStatus(v as CampaignStatus | "all")}
          placeholder="Статус"
          className="xl:w-[130px]"
          options={[
            { value: "all", label: "Все статусы" },
            { value: "draft", label: "Черновик" },
            { value: "scheduled", label: "Запланирована" },
            { value: "running", label: "Запущена" },
            { value: "done", label: "Завершена" },
            { value: "canceled", label: "Отменена" },
          ]}
        />

        <FilterSelect
          value={tag || "all"}
          onValueChange={(v) => onTag(v === "all" ? "" : v)}
          placeholder="Тег"
          className="xl:w-[130px]"
          options={[
            { value: "all", label: "Все теги" },
            ...tags.map((t) => ({ value: t, label: t })),
          ]}
        />

        <FilterSelect
          value={country || "all"}
          onValueChange={(v) => onCountry(v === "all" ? "" : v)}
          placeholder="Страна"
          className="xl:w-[130px]"
          options={[
            { value: "all", label: "Все страны" },
            ...countries.map((c) => ({ value: c.code, label: c.name })),
          ]}
        />

        <FilterSelect
          value={datePreset || "all"}
          onValueChange={(v) => onDatePreset(v === "all" ? "" : v)}
          placeholder="Дата"
          className="xl:w-[130px]"
          options={[
            { value: "all", label: "Все время" },
            { value: "today", label: "Сегодня" },
            { value: "week", label: "Эта неделя" },
            { value: "month", label: "Этот месяц" },
          ]}
        />
      </div>
    </div>
  );
}
