import { ModulesHeader } from "@/widgets/modules-header/ui/ModulesHeader";
import { ModulesList } from "@/widgets/modules-list/ui/ModulesList";

export default function ModulesPage() {
  return (
    <div className="grid h-full min-h-0 grid-rows-[auto_1fr] gap-y-[10px]">
      <ModulesHeader />
      <ModulesList />
    </div>
  );
}
