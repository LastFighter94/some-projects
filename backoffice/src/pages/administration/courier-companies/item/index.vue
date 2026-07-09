<template>
  <catalogTemplatePageItem
    :is-loading="isLoading"
    without-background
    :is-create-page="!isEdit"
    @cancel="cancelClicked"
  >
    <uiTabs
      :tabs="tabs"
      v-model:value="activeTab"
      :class="b('tabs')"
    />

    <component
      v-if="activeTab"
      :key="activeTab"
      :is="pages[activeTab]"
    />
  </catalogTemplatePageItem>
</template>

<script setup lang="ts">
import { computed, ref, reactive } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { catalogTemplatePageItem } from '@/components/templates/template-page-item';
import { translate } from '@/utils/i18n.ts';
import { CREATE_MODE } from '@/router/model.ts';
import { useStyle } from '@/utils/style.ts';
import { uiTabs } from '@/components/ui/tabs';
import { TabItem } from '@/components/ui/tabs/model';
import { Basic } from './basic';
import { Limitations } from './limitations';

const { b } = useStyle('courier-companies-item');

const route = useRoute();
const router = useRouter();

const isLoading = ref(false);
const activeTab = ref('Basic');
const tabs = reactive<TabItem[]>([
  {
    label: translate('page.courier-companies-item.basic'),
    value: 'Basic',
  },
  {
    label: translate('page.courier-companies-item.limitations'),
    value: 'Limitations',
  },
]);

type Pages = {
  [k: string]: any
}

const pages: Pages = {
  Basic,
  Limitations,
};

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

function cancelClicked() {
  router.back();
}

</script>

<style scoped lang="scss">
.courier-companies-item {

}
</style>
