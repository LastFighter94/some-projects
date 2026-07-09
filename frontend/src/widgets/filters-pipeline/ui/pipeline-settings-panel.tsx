import { useState } from "react";
import type { PipelineFilterDto } from "@/entities/filters-pipeline/model/types";
import {
  getDictionaryTypeLabel,
  isRegexDictionaryType,
  type DictionaryType,
} from "@/entities/dictionary/model/types";
import { ChevronDown } from "lucide-react";

import { LabeledInput } from "@/shared/ui/labeled-input/labeled-input";
import { Text } from "@/shared/ui/typography/text";
import { Button } from "@/shared/ui/kit/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/shared/ui/kit/collapsible";
import { Switch } from "@/shared/ui/kit/switch";
import { Textarea } from "@/shared/ui/kit/textarea";

import { usePipelineConfigStore } from "@/entities/filters-pipeline/model/store";
import { FilterOverridesSection } from "./overrides";

type Props = {
  step: PipelineFilterDto | null;
  onCancel?: () => void;
  onSave?: () => void;
  onSaveDictionary?: (type: DictionaryType) => void;
};

export function PipelineSettingsPanel({ step, onCancel, onSave, onSaveDictionary }: Props) {
  const [isDictionariesOpen, setIsDictionariesOpen] = useState(false);
  const draft = usePipelineConfigStore((s) => (step ? s.draftById[step.id] : undefined));
  const dictionaryDraftByType = usePipelineConfigStore((s) => s.dictionaryDraftByType);
  const dictionarySavingByType = usePipelineConfigStore((s) => s.dictionarySavingByType);

  const setDraftField = usePipelineConfigStore((s) => s.setDraftField);
  const setDictionaryDraft = usePipelineConfigStore((s) => s.setDictionaryDraft);
  const setDictionaryEnabled = usePipelineConfigStore((s) => s.setDictionaryEnabled);
  const isDictionariesLoading = usePipelineConfigStore((s) => s.isDictionariesLoading);
  const isSaving = usePipelineConfigStore((s) => s.isSaving);

  if (!step) {
    return (
      <div className="rounded-md border border-black/25 bg-card p-6 text-sm text-muted-foreground">
        No filter selected
      </div>
    );
  }

  const dictionaries = step.dictionaries ?? [];
  const hasFields = Boolean(step.fields?.length);
  const hasDictionaries = dictionaries.length > 0;

  return (
    <div className="flex min-h-0 flex-1 flex-col rounded-md border border-black/25 bg-card p-0">
      <div className="flex items-center gap-3 border-b border-black/25 p-[15px]">
        <Text size="xl" weight="semibold">
          {step.name}
        </Text>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-4">
        <div className="flex w-full flex-col gap-4">
          {hasFields ? (
            <div className="flex flex-wrap gap-[24px] w-full">
              {step.fields.map((field) => {
                const rawValue = draft?.fields?.[field.id] ?? field.value;

                if (field.type === "boolean") {
                  const checked = typeof rawValue === "boolean" ? rawValue : Boolean(rawValue);

                  return (
                    <div
                      key={field.id}
                      className="flex flex-col items-start gap-3 w-full md:w-auto"
                    >
                      <label className="text-sm">{field.label}</label>
                      <Switch
                        checked={checked}
                        onCheckedChange={(v) => setDraftField(step.id, field.id, v)}
                      />
                    </div>
                  );
                }

                const inputValue: string | number | "" =
                  typeof rawValue === "number" || typeof rawValue === "string" ? rawValue : "";

                return (
                  <LabeledInput
                    key={field.id}
                    className="w-full md:flex-1 md:min-w-[400px]"
                    type={field.type === "number" ? "number" : "text"}
                    label={field.label}
                    value={inputValue}
                    onChange={(e) => {
                      const s = e.target.value;

                      if (field.type === "number") {
                        setDraftField(step.id, field.id, s === "" ? "" : Number(s));
                      } else {
                        setDraftField(step.id, field.id, s);
                      }
                    }}
                  />
                );
              })}
            </div>
          ) : null}

          {hasDictionaries ? (
            <Collapsible
              open={isDictionariesOpen}
              onOpenChange={setIsDictionariesOpen}
              className="rounded-md border border-black/15 bg-background/50"
            >
              <CollapsibleTrigger asChild>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-3 p-4 text-left"
                >
                  <div className="min-w-0">
                    <Text weight="semibold">Dictionaries</Text>
                    <div className="text-xs text-muted-foreground">
                      {dictionaries.length} items
                      {isDictionariesLoading ? " · Loading..." : ""}
                    </div>
                  </div>

                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isDictionariesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </CollapsibleTrigger>

              <CollapsibleContent className="border-t border-black/15 p-4">
                <div className="flex flex-col gap-4">
                  {isDictionariesLoading ? (
                    <div className="text-sm text-muted-foreground">Loading dictionaries...</div>
                  ) : null}

                  {dictionaries.map((dictionaryType) => {
                    const dictionaryDraft = dictionaryDraftByType[dictionaryType];
                    const isDictionarySaving = dictionarySavingByType[dictionaryType] ?? false;
                    const isRegexDictionary = isRegexDictionaryType(dictionaryType);

                    return (
                      <div
                        key={dictionaryType}
                        className="rounded-md border border-black/15 bg-card p-4"
                      >
                        <div className="mb-3 flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <Text weight="semibold">{getDictionaryTypeLabel(dictionaryType)}</Text>
                            <div className="text-xs text-muted-foreground">{dictionaryType}</div>
                          </div>
                        </div>

                        <div className="flex flex-col gap-3 md:flex-row md:items-start">
                          <Textarea
                            rows={5}
                            className="min-h-[120px] flex-1 resize-y"
                            placeholder={
                              isRegexDictionary ? "^test-.*$\n^shop-.*$" : "casino, poker, betting"
                            }
                            value={dictionaryDraft?.text ?? ""}
                            disabled={isDictionariesLoading || isDictionarySaving}
                            onChange={(e) => setDictionaryDraft(dictionaryType, e.target.value)}
                          />

                          <div className="flex min-w-[140px] items-center justify-between gap-3 rounded-md border border-black/15 px-3 py-2">
                            <span className="text-sm">Active</span>
                            <Switch
                              checked={dictionaryDraft?.enabled ?? true}
                              disabled={isDictionariesLoading || isDictionarySaving}
                              onCheckedChange={(value) =>
                                setDictionaryEnabled(dictionaryType, value)
                              }
                            />
                          </div>
                        </div>

                        <div className="mt-2 text-xs text-muted-foreground">
                          {isRegexDictionary
                            ? "Regex rules are listed one per line. Add a new line to create an entry, or remove a line and save the dictionary to delete an entry."
                            : "Values are comma-separated. Add a new value to create an entry, or remove a value and save the dictionary to delete an entry."}
                        </div>

                        <div className="mt-3 flex justify-end">
                          <Button
                            size="sm"
                            onClick={() => onSaveDictionary?.(dictionaryType)}
                            disabled={isDictionariesLoading || isDictionarySaving}
                          >
                            Save
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CollapsibleContent>
            </Collapsible>
          ) : null}

          <FilterOverridesSection step={step} />

          {!hasFields && !hasDictionaries && !step.overrides?.length ? (
            <div className="text-sm text-muted-foreground">No data</div>
          ) : null}
        </div>
      </div>

      <div className="flex justify-end gap-[8px] w-full text-sm p-4 pt-0">
        <Button variant="secondary" onClick={onCancel} disabled={isSaving}>
          Cancel
        </Button>
        <Button onClick={onSave} disabled={isSaving}>
          Save
        </Button>
      </div>
    </div>
  );
}
