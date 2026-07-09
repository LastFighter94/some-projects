<template>
  <div :class="b()">
    <h1>Оформление заказа</h1>

    <UiTabs
      v-model:active-tab-index="selectedTab"
      usual-text
      :tabs="TABS"
      :width="'170px'"
      :class="b('tabs')"
    />

    <Switch
      label="Юридическое лицо"
      :toggle="isLegalEntity"
      :class="b('switch')"
      @change-toggle="isLegalEntity = !isLegalEntity"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { UiTabs } from '~/shared/ui/ui-form/tabs';
import { useOrderRegistrationStore } from '~/entities/checkout/store.ts';
import { Switch } from '~/shared/ui/ui-form/switch';

type TabIndex = 0 | 1;
const TABS = ['Физическое лицо', 'Юридическое лицо'] as const;

const selectedTab = ref<TabIndex>(0);
const isLegalEntity = ref(false);

const orderRegistrationStore = useOrderRegistrationStore();

watch(
  selectedTab,
  (value) => {
    if (value === 0) {
      orderRegistrationStore.setIsIndividual(true);
    } else {
      orderRegistrationStore.setIsIndividual(false);
    }
  },
  { deep: true, immediate: true },
);

watch(
  isLegalEntity,
  (value) => {
    orderRegistrationStore.setIsIndividual(!value);
  },
  { deep: true, immediate: true },
);

const { b } = useStyle('order-registration-head-section');
</script>

<style scoped lang="scss">
$block: 'order-registration-head-section';

.#{$block} {
  font-family: Manrope, serif;
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: -4px;

  @include tablet {
    justify-content: space-between;
    align-items: center;
    flex-direction: row;
    margin-bottom: 28px;
  }

  > h1 {
    font-size: 28px;
    font-style: normal;
    font-weight: 700;
    line-height: 120%; /* 33.6px */

    @include tablet {
      font-size: 40px;
      line-height: 130%; /* 52px */
    }
  }

  &__tabs {
    display: none;

    @include tablet {
      display: grid;
    }
  }

  &__switch {
    display: flex;

    @include tablet {
      display: none;
    }
  }
}
</style>
