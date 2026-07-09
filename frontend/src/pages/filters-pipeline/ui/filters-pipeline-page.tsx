import { FiltersPipelineHeader } from "@/widgets/filters-pipeline-header/ui/filters-pipeline-header";
import { FiltersPipeline } from "@/widgets/filters-pipeline/ui/filters-pipeline";

export default function FiltersPipelinePage() {
  return (
    <div className="flex h-full min-h-0 flex-col gap-[12px]">
      {/* TODO убрать хедер из виджетов и расидать рабочую область по виджетам на страницу */}
      <FiltersPipelineHeader />

      <FiltersPipeline />
    </div>
  );
}
