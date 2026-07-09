import * as React from "react";
import { usePushCreateStore } from "@/store/use-push-create-store";
import { usePwas } from "@/hooks/use-pwas";
import { getTags } from "@/api/reference";
import { getCountries } from "@/api/pwas";
import {
  MultiSelect,
  type MultiSelectOption,
} from "@/components/ui/multi-select";

export function PushSegmentationFilters() {
  const {
    pwaTags,
    setPwaTags,
    pwaIds,
    setPwaIds,
    domainIds,
    setDomainIds,
    countries,
    setCountries,
  } = usePushCreateStore();
  const { pwas, loading: pwasLoading, fetch: fetchPwas } = usePwas();

  const [allTagOptions, setAllTagOptions] = React.useState<MultiSelectOption[]>(
    [],
  );
  const [countryOptions, setCountryOptions] = React.useState<
    MultiSelectOption[]
  >([]);

  React.useEffect(() => {
    // Монтируется сразу (forceMount родителя); fetchPwas — локальный стейт хука usePwas.
    fetchPwas();
    // Дублирует getTags из PushFormParams — безопасно, разный локальный стейт опций.
    getTags()
      .then((res) =>
        setAllTagOptions(
          res.tags.map((t) => ({ value: t.name, label: t.name })),
        ),
      )
      .catch(() => {});
    getCountries()
      .then((res) =>
        setCountryOptions(
          res.countries.map((c) => ({ value: c.code, label: c.name })),
        ),
      )
      .catch(() => {});
  }, [fetchPwas]);

  const pwaOptions = pwas.map((p) => ({ value: String(p.id), label: p.name }));
  const selectedPwaStrings = pwaIds.map(String);

  const selectedPwas =
    pwaIds.length > 0 && !pwasLoading
      ? pwas.filter((p) => pwaIds.includes(p.id))
      : null;

  const tagOptions: MultiSelectOption[] = selectedPwas
    ? (() => {
        const available = new Set(selectedPwas.flatMap((p) => p.tags));
        return allTagOptions.filter((t) => available.has(t.value));
      })()
    : allTagOptions;

  const domainOptions: MultiSelectOption[] = selectedPwas
    ? selectedPwas
        .filter((p) => p.domain_name !== null)
        .map((p) => ({ value: String(p.domain_id), label: p.domain_name! }))
    : [];

  React.useEffect(() => {
    if (pwaIds.length === 0 || pwasLoading) return;

    const selected = pwas.filter((p) => pwaIds.includes(p.id));
    if (selected.length === 0) return;

    const validTags = new Set(selected.flatMap((p) => p.tags));
    const invalidTags = pwaTags.filter((t) => !validTags.has(t));
    if (invalidTags.length > 0)
      setPwaTags(pwaTags.filter((t) => validTags.has(t)));

    const validDomainIds = new Set(
      selected
        .map((p) => p.domain_id)
        .filter((id): id is number => id !== null),
    );
    const invalidDomains = domainIds.filter((id) => !validDomainIds.has(id));
    if (invalidDomains.length > 0)
      setDomainIds(domainIds.filter((id) => validDomainIds.has(id)));
  }, [pwaIds, pwas, pwasLoading, pwaTags, domainIds, setPwaTags, setDomainIds]);

  function handlePwaChange(values: string[]) {
    setPwaIds(values.map(Number));
  }

  return (
    <div className="w-full rounded-[12px] border border-[#E5E5E5] light:bg-white p-4 pb-6 shadow-sm dark:border-border">
      <div className="flex flex-col gap-5">
        <h3 className="text-xl font-semibold text-[#0A0A0A] dark:text-foreground">
          По PWA
        </h3>

        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-foreground">PWA</span>
          <MultiSelect
            options={pwaOptions}
            value={selectedPwaStrings}
            onChange={handlePwaChange}
            placeholder="Выберите одну или несколько PWA"
            searchPlaceholder="Поиск PWA..."
          />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-foreground">
            По тегам PWA
          </span>
          <MultiSelect
            options={tagOptions}
            value={pwaTags}
            onChange={setPwaTags}
            placeholder={
              pwaIds.length === 0
                ? "Сначала выберите PWA"
                : "Выберите один или несколько тегов"
            }
            searchPlaceholder="Поиск тегов..."
            disabled={pwaIds.length === 0}
          />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-foreground">Домены</span>
          <MultiSelect
            options={domainOptions}
            value={domainIds.map(String)}
            onChange={(values) => setDomainIds(values.map(Number))}
            placeholder={
              pwaIds.length === 0
                ? "Сначала выберите PWA"
                : "Выберите один или несколько доменов"
            }
            searchPlaceholder="Поиск доменов..."
            disabled={pwaIds.length === 0}
          />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-foreground">Страны</span>
          <MultiSelect
            options={countryOptions}
            value={countries}
            onChange={setCountries}
            placeholder="Выберите одну или несколько стран"
            searchPlaceholder="Поиск стран..."
          />
        </div>
      </div>
    </div>
  );
}
