import { AggregationHeader } from "@/widgets/aggregation-header/ui/aggregation-header";
import { AggregationTable } from "@/widgets/aggregation-table-tabs/ui/aggregation-table-tabs";

export default function AggregationPage() {
  return (
    <div className="flex flex-col gap-[12px] h-full">
      <AggregationHeader />
      <AggregationTable />
    </div>
  );
}
