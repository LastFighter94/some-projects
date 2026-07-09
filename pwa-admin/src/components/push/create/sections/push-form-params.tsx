import * as React from "react";
import { Input } from "@/components/ui/input";
import {
  MultiSelect,
  type MultiSelectOption,
} from "@/components/ui/multi-select";
import { usePushCreateStore } from "@/store/use-push-create-store";
import { getTags } from "@/api/reference";

export function PushFormParams() {
  const { name, setName, tags, setTags, hasSubmitted, getErrors } =
    usePushCreateStore();

  const errors = hasSubmitted ? getErrors() : {};

  const [tagOptions, setTagOptions] = React.useState<MultiSelectOption[]>([]);

  React.useEffect(() => {
    // Дублирует getTags в PushSegmentationFilters при forceMount родителя.
    getTags()
      .then((res) =>
        setTagOptions(res.tags.map((t) => ({ value: t.name, label: t.name }))),
      )
      .catch(() => {});
  }, []);

  return (
    <div className="w-full mt-2 rounded-xl border border-border light:bg-white shadow-sm">
      <div className="flex flex-col gap-5 px-4 pt-4 pb-5">
        <h3 className="text-xl font-semibold text-foreground">
          Параметры рассылки
        </h3>
        <div className="flex gap-3">
          <div className="flex flex-1 flex-col gap-2">
            <label className="text-sm font-medium text-foreground">
              Название
            </label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Акция выходного дня..."
              className="h-9 rounded-[8px] border-border shadow-xs dark:bg-background"
            />
            {errors.name && (
              <p className="text-xs text-destructive">{errors.name}</p>
            )}
          </div>
          <div className="flex flex-1 flex-col gap-2">
            <label className="text-sm font-medium text-foreground">Теги</label>
            <MultiSelect
              options={tagOptions}
              value={tags}
              onChange={setTags}
              placeholder="Выберите теги"
              searchPlaceholder="Поиск тегов..."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
