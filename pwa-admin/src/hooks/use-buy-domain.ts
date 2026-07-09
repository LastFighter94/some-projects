import { useState, useEffect } from "react";
import { toast } from "sonner";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import { searchDomains, buyDomain, getCloudflareAccounts } from "@/api/domains";
import { toastError } from "@/lib/toast";
import type { CloudflareAccount } from "@/api/domains";

export function useBuyDomain() {
  const { step1, setStep1 } = usePwaCreateStore();
  const [searching, setSearching] = useState(false);
  const [buying, setBuying] = useState(false);
  const [accounts, setAccounts] = useState<CloudflareAccount[]>([]);
  const [accountsLoading, setAccountsLoading] = useState(true);

  useEffect(() => {
    getCloudflareAccounts()
      .then(({ accounts }) =>
        setAccounts(accounts.filter((a) => a.status === "active")),
      )
      .catch(console.error)
      .finally(() => setAccountsLoading(false));
  }, []);

  async function search() {
    const q = step1.buyQuery.trim();
    if (!q) return;
    setSearching(true);
    try {
      const { results } = await searchDomains({ name: q });
      const firstAvailable = results.find((r) => r.available)?.domain ?? null;
      setStep1({ buyResults: results, buySelectedName: firstAvailable });
    } catch (e) {
      console.error(e);
    } finally {
      setSearching(false);
    }
  }

  async function buy() {
    if (!step1.buySelectedName) return;
    setBuying(true);
    try {
      const periodYears = step1.buyPeriodYears >= 1 ? step1.buyPeriodYears : 1;
      const domain = await buyDomain({
        name: step1.buySelectedName,
        period_years: periodYears,
        ...(step1.buyCfAccountId != null
          ? { cf_account_id: step1.buyCfAccountId }
          : {}),
      });
      toast.success("Домен куплен");
      setStep1({ buyCreatedDomainId: domain.id });
    } catch (e) {
      toastError(e, "Не удалось купить домен");
    } finally {
      setBuying(false);
    }
  }

  function cancel() {
    setStep1({
      buyQuery: "",
      buyResults: [],
      buySelectedName: null,
      buyCfAccountId: null,
      buyCreatedDomainId: null,
    });
  }

  return { accounts, accountsLoading, searching, buying, search, buy, cancel };
}
