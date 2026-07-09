import { useState } from "react";
import type { PipelineFilterDto } from "@/entities/filters-pipeline/model/types";
import { ChevronDown } from "lucide-react";
import { Button } from "@/shared/ui/kit/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/shared/ui/kit/collapsible";
import { Text } from "@/shared/ui/typography/text";
import { Plus } from "lucide-react";

import { FilterOverrideBlock } from "./FilterOverrideBlock";

type Props = {
  step: PipelineFilterDto;
};

export function FilterOverridesSection({ step }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [draftIds, setDraftIds] = useState<string[]>([]);

  const overrides = step.overrides ?? [];
  const fields = step.fields ?? [];
  const totalCount = overrides.length + draftIds.length;

  const handleAdd = () => {
    setDraftIds((prev) => [...prev, `draft-${Date.now()}`]);
    if (!isOpen) setIsOpen(true);
  };

  const handleRemoveDraft = (tempId: string) => {
    setDraftIds((prev) => prev.filter((id) => id !== tempId));
  };

  return (
    <Collapsible
      open={isOpen}
      onOpenChange={setIsOpen}
      className="rounded-md border border-black/15 bg-background/50"
    >
      <CollapsibleTrigger asChild>
        <button
          type="button"
          className="flex w-full items-center justify-between gap-3 p-4 text-left"
        >
          <div className="min-w-0">
            <Text weight="semibold">Overrides</Text>
            <div className="text-xs text-muted-foreground">{totalCount} items</div>
          </div>

          <ChevronDown
            className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
          />
        </button>
      </CollapsibleTrigger>

      <CollapsibleContent className="border-t border-black/15 p-4">
        <div className="flex flex-col gap-4">
          {overrides.map((override, index) => (
            <FilterOverrideBlock
              key={`${override.id}-${override.updated_at}`}
              filterName={step.id}
              override={override}
              fields={fields}
              index={index}
            />
          ))}

          {draftIds.map((tempId, index) => (
            <FilterOverrideBlock
              key={tempId}
              filterName={step.id}
              override={null}
              fields={fields}
              index={overrides.length + index}
              onRemoveDraft={() => handleRemoveDraft(tempId)}
            />
          ))}

          <Button variant="outline" size="sm" onClick={handleAdd} className="w-fit">
            <Plus className="h-4 w-4" />
            Add
          </Button>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
