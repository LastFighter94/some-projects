import { AllDatabaseTable } from "@/widgets/domains-tables/ui/all-database-table";
import { CommonStatistics } from "@/widgets/statistics/ui/common-statistics";

export default function AllDatabasePage() {
  return (
    <div className="h-full grid grid-rows-[auto_1fr] gap-5 min-h-0">
      <CommonStatistics />
      <AllDatabaseTable />
    </div>
  );
}
