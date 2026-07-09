import { useState } from "react";
import type {
  FilterOverrideDto,
  PipelineFilterFieldDto,
} from "@/entities/filters-pipeline/model/types";
import { toFieldsObject } from "@/entities/filters-pipeline/model/store";
import { LabeledInput } from "@/shared/ui/labeled-input/labeled-input";
import { Text } from "@/shared/ui/typography/text";
import { Button } from "@/shared/ui/kit/button";
import { Switch } from "@/shared/ui/kit/switch";
import { Trash2 } from "lucide-react";

import {
  useUpdateFilterOverrideMutation,
  useDeleteFilterOverrideMutation,
  useCreateFilterOverrideMutation,
} from "@/features/filters-pipeline/model/override-mutations";

type Props = {
  filterName: string;
  override: FilterOverrideDto | null;
  fields: PipelineFilterFieldDto[];
  index: number;
  onRemoveDraft?: () => void;
};

export function FilterOverrideBlock({ filterName, override, fields, index, onRemoveDraft }: Props) {
  const isNew = override === null;

  const [maskPattern, setMaskPattern] = useState(override?.mask_pattern ?? "");
  const [enabled, setEnabled] = useState(override?.enabled ?? true);
  const [config, setConfig] = useState<Record<string, string | number | boolean>>(
    () => override?.config ?? toFieldsObject(fields),
  );

  const updateConfig = (fieldId: string, value: string | number | boolean) => {
    setConfig((prev) => ({ ...prev, [fieldId]: value }));
  };

  const createMutation = useCreateFilterOverrideMutation();
  const updateMutation = useUpdateFilterOverrideMutation();
  const deleteMutation = useDeleteFilterOverrideMutation();

  const isSaving = createMutation.isPending || updateMutation.isPending || deleteMutation.isPending;

  const handleSave = () => {
    if (isNew) {
      createMutation.mutate(
        {
          filterName,
          body: {
            mask_pattern: maskPattern,
            enabled,
            config: Object.keys(config).length ? config : undefined,
          },
        },
        {
          onSuccess: () => onRemoveDraft?.(),
        },
      );
    } else {
      updateMutation.mutate({
        filterName,
        overrideId: override.id,
        body: {
          mask_pattern: maskPattern,
          enabled,
          config: Object.keys(config).length ? config : undefined,
        },
      });
    }
  };

  const handleDelete = () => {
    if (isNew) {
      onRemoveDraft?.();
    } else {
      deleteMutation.mutate({ filterName, overrideId: override.id });
    }
  };

  return (
    <div className="rounded-md border border-black/15 bg-card p-4">
      <div className="mb-4 flex items-center justify-between gap-3 border-b border-black/15 pb-4">
        <Text weight="semibold">Parameters #{index + 1}</Text>
        <Button
          variant="ghost"
          size="sm"
          className="text-destructive hover:text-destructive"
          onClick={handleDelete}
          disabled={isSaving}
        >
          <Trash2 className="h-4 w-4" />
          Delete
        </Button>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col items-start gap-4">
          <div className="flex min-w-[80px] items-center justify-between gap-2">
            <span className="text-sm">Mask</span>
            <Switch checked={enabled} onCheckedChange={setEnabled} />
          </div>
          <div className="w-full md:flex-1 md:min-w-[200px]">
            <LabeledInput
              placeholder="*.com,*.net"
              value={maskPattern}
              onChange={(e) => setMaskPattern(e.target.value)}
              disabled={!enabled}
            />
          </div>
        </div>

        {fields.length > 0 ? (
          <div className="flex flex-wrap gap-[24px]">
            {fields.map((field) => {
              const rawValue = config[field.id] ?? field.value;

              if (field.type === "boolean") {
                const checked = typeof rawValue === "boolean" ? rawValue : Boolean(rawValue);
                return (
                  <div key={field.id} className="flex flex-col items-start gap-3 w-full md:w-auto">
                    <label className="text-sm">{field.label}</label>
                    <Switch
                      checked={checked}
                      onCheckedChange={(v) => updateConfig(field.id, v)}
                      disabled={!enabled}
                    />
                  </div>
                );
              }

              const inputValue: string | number | "" =
                typeof rawValue === "number" || typeof rawValue === "string" ? rawValue : "";

              return (
                <LabeledInput
                  key={field.id}
                  className="w-full md:flex-1 md:min-w-[200px]"
                  type={field.type === "number" ? "number" : "text"}
                  label={field.label}
                  value={inputValue}
                  onChange={(e) => {
                    const s = e.target.value;
                    if (field.type === "number") {
                      updateConfig(field.id, s === "" ? 0 : Number(s));
                    } else {
                      updateConfig(field.id, s);
                    }
                  }}
                  disabled={!enabled}
                />
              );
            })}
          </div>
        ) : null}
      </div>

      <div className="mt-4 flex justify-end">
        <Button onClick={handleSave} disabled={isSaving || !maskPattern.trim()}>
          Save
        </Button>
      </div>
    </div>
  );
}
