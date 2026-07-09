import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { DomainCardHeader } from "@/widgets/domain-card-header/ui/DomainCardHeader";
import { DomainInfo } from "@/widgets/domain-info/ui/domain-info";
import { AdditionalDomainInfo } from "@/widgets/additional-domain-info/ui/additional-domain-info";
import { DomainHistorySection } from "@/widgets/domain-history/ui/domain-history-section";
import { DomainFilterResultsSection } from "@/widgets/domain-filter-results/ui/domain-filter-results-section";

import { useDomainDetailsStore } from "@/entities/domain/model/domain-details.store";
import { useDomainDetailsAutoRefresh } from "@/features/domain-actions/model/use-domain-details-auto-refresh";
import { useSearchViewStore } from "@/pages/search/model/search-view.store";

export function SearchDetails() {
  const { domainId } = useParams();
  const navigate = useNavigate();

  const openDetails = useSearchViewStore((s) => s.openDetails);
  const backToTable = useSearchViewStore((s) => s.backToTable);

  const loadDetails = useDomainDetailsStore((s) => s.open);
  const clearDetails = useDomainDetailsStore((s) => s.clear);

  useEffect(() => {
    const id = Number(domainId);
    if (!domainId || !Number.isFinite(id)) {
      navigate("/search", { replace: true });
      return;
    }

    openDetails(id);
    loadDetails(id);

    return () => {
      backToTable();
      clearDetails();
    };
  }, [domainId, navigate, openDetails, loadDetails, backToTable, clearDetails]);

  const numericId = Number(domainId);
  const autoRefreshId = Number.isFinite(numericId) ? numericId : null;
  useDomainDetailsAutoRefresh(autoRefreshId);

  return (
    <div className="h-full overflow-y-auto overflow-x-hidden scrollbar-thin">
      <DomainCardHeader />
      <div className="h-full min-h-0 grid grid-rows-[auto_minmax(0,1fr)] gap-[9px]">
        <DomainInfo />
        <AdditionalDomainInfo />
      </div>
      {Number.isFinite(numericId) && (
        <div className="grid grid-cols-2 gap-3 mt-3 mb-4 min-h-[50vh] max-h-[100vh]">
          <DomainHistorySection domainId={numericId} />
          <DomainFilterResultsSection domainId={numericId} />
        </div>
      )}
    </div>
  );
}
