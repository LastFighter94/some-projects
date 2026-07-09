import { useState, useEffect } from "react";
import { toast } from "sonner";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import { getDomains, createSubdomain } from "@/api/domains";
import { toastError } from "@/lib/toast";
import type { Domain } from "@/api/domains";

export function useSubdomain() {
  const { step1, setStep1 } = usePwaCreateStore();
  const [baseDomains, setBaseDomains] = useState<Domain[]>([]);
  const [domainsLoading, setDomainsLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    getDomains({ status: "active" })
      .then(({ domains }) => setBaseDomains(domains))
      .catch(console.error)
      .finally(() => setDomainsLoading(false));
  }, []);

  const baseDomain = baseDomains.find((d) => d.id === step1.subBaseDomainId);
  const fullDomain =
    step1.subPrefix && baseDomain
      ? `${step1.subPrefix}.${baseDomain.name}`
      : null;

  async function create() {
    if (!step1.subPrefix.trim() || !step1.subBaseDomainId) return;
    setCreating(true);
    try {
      // TODO: уточнить с беком — POST /domains/subdomain не задокументирован в API доке
      const domain = await createSubdomain({
        prefix: step1.subPrefix.trim(),
        base_domain_id: step1.subBaseDomainId,
      });
      toast.success("Субдомен создан");
      setStep1({ subCreatedDomainId: domain.id });
    } catch (e) {
      toastError(e, "Не удалось создать субдомен");
    } finally {
      setCreating(false);
    }
  }

  function cancel() {
    setStep1({
      subPrefix: "",
      subBaseDomainId: null,
      subCreatedDomainId: null,
    });
  }

  return { baseDomains, domainsLoading, creating, fullDomain, create, cancel };
}
