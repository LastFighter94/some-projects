import { ref } from 'vue';
import { fetchDictionaryOptions } from '@/composables/sync-data-options/base.ts';
import api from '@/api';
import type { FormSelectOption } from '@/components/form/select/model.ts';
import { LintTypeNames } from '@/api/model/link-type.ts';

export function useLinkTypeOptions() {
  const isLoadingLinkTypes = ref(false);
  const linkTypeOptions = ref<Array<FormSelectOption>>([]);

  function fetchLinkTypeOptions() {
    return fetchDictionaryOptions(
      api.link.type.findByName1(undefined, 1, 100),
      (item) => ({
        label: `${item.name} - ${LintTypeNames[item.directionalType]}`,
        value: item.id as string,
      }),
      linkTypeOptions,
      isLoadingLinkTypes,
    );
  }

  return {
    isLoadingLinkTypes,
    linkTypeOptions,
    fetchLinkTypeOptions,
  };
}
