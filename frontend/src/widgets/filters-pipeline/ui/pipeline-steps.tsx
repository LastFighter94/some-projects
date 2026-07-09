import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/kit/button";
import { ArrowRight, Settings2 } from "lucide-react";
import { Fragment } from "react";
import type { PipelineFilterDto } from "@/entities/filters-pipeline/model/types";

type Props = {
  steps: PipelineFilterDto[];
  activeId: string | null;
  onSelect: (id: string) => void;
  className?: string;
};

export function PipelineSteps({ steps, activeId, onSelect, className }: Props) {
  return (
    <div className={cn("flex", className)}>
      {steps.map((filter, idx) => {
        const active = filter.id === activeId;
        const isLast = idx === steps.length - 1;

        return (
          <Fragment key={filter.id}>
            <div
              className={cn(
                "flex flex-col justify-between",
                "h-[157px] w-full",
                "rounded-md border border-black/25 bg-card p-[12px] text-left",
                active && "border-2 border-blue-600",
              )}
            >
              <div className="text-md font-normal">{filter.name}</div>

              <div className="flex justify-between items-center">
                <Button onClick={() => onSelect(filter.id)} variant="outline" size="icon-sm">
                  <Settings2 />
                </Button>
              </div>
            </div>

            {!isLast ? (
              <div className="flex items-center">
                <ArrowRight />
              </div>
            ) : null}
          </Fragment>
        );
      })}
    </div>
  );
}
