import { usePipelineConfigStore } from "@/entities/filters-pipeline/model/store";
import { PipelineSettingsPanel } from "./pipeline-settings-panel";
import { PipelineSteps } from "./pipeline-steps";
import { useEffect } from "react";
import {
  useSavePipelineDictionaryMutation,
  useSavePipelineFilterMutation,
} from "@/features/filters-pipeline/model/mutations";

export function FiltersPipeline() {
  const filters = usePipelineConfigStore((s) => s.filters);
  const activeId = usePipelineConfigStore((s) => s.activeId);
  const setActive = usePipelineConfigStore((s) => s.setActive);

  const isLoading = usePipelineConfigStore((s) => s.isLoading);
  const error = usePipelineConfigStore((s) => s.error);

  const load = usePipelineConfigStore((s) => s.load);
  const loadDictionariesForFilter = usePipelineConfigStore((s) => s.loadDictionariesForFilter);
  const resetDraft = usePipelineConfigStore((s) => s.resetDraft);

  const saveFilterMutation = useSavePipelineFilterMutation();
  const saveDictionaryMutation = useSavePipelineDictionaryMutation();

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (!activeId) return;
    void loadDictionariesForFilter(activeId);
  }, [activeId, loadDictionariesForFilter]);

  const activeFilter = filters.find((f) => f.id === activeId) ?? null;

  return (
    <div className="flex h-full min-h-0 flex-col rounded-md pt-0">
      {isLoading ? <div className="text-sm text-muted-foreground">Loading…</div> : null}
      {!isLoading && error ? <div className="text-sm text-destructive">{error}</div> : null}

      {!isLoading && !error && !filters.length ? (
        <div className="text-sm text-muted-foreground">No data</div>
      ) : null}

      {filters.length ? (
        <div className="flex min-h-0 flex-1 flex-col gap-6">
          <PipelineSteps steps={filters} activeId={activeId} onSelect={setActive} />

          <PipelineSettingsPanel
            step={activeFilter}
            onCancel={() => {
              if (activeFilter) resetDraft(activeFilter.id);
            }}
            onSave={() => {
              if (activeFilter) saveFilterMutation.mutate({ filterId: activeFilter.id });
            }}
            onSaveDictionary={(type) => {
              saveDictionaryMutation.mutate({ type });
            }}
          />
        </div>
      ) : null}
    </div>
  );
}
