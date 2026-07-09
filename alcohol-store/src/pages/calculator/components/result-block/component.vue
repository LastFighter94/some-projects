<template>
  <div :class="b()">
    <div :class="b('head')">
      <p :class="b('title')">Результат</p>
      <ShareButton @click="isModalOpened = true" />
    </div>

    <div :class="b('wrapper')">
      <CalculatorPriorityTable />
      <CalculatorAlcoholSummaryTable />
    </div>
  </div>

  <ModalDialog v-model:show="isModalOpened" max-width="500px">
    <template #content>
      <SocialShareModal
        :social-images="socialImagesData"
        title="Поделиться результатом"
      />
    </template>
  </ModalDialog>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { ShareButton } from '~/features/share-button';
import { ModalDialog } from '~/shared/ui/modal/dialog';
import { SocialShareModal } from '~/features/social-share-modal';
import { CalculatorAlcoholSummaryTable } from '~/pages/calculator/components/summary-table';
import { CalculatorPriorityTable } from '~/pages/calculator/components/priority-table';
import { socialImagesData } from '~/pages/calculator/components/result-block/model';
import { useStyle } from '~/shared/lib/style';

const isModalOpened = ref(false);
const { b } = useStyle('result-block');
</script>

<style scoped lang="scss">
$block: 'result-block';

.#{$block} {
  width: 100%;
  margin-top: 40px;

  @include small-desktop {
    margin-top: 0;
  }

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__title {
    color: color(dark-violet);
    font-size: 24px;
    font-weight: 700;
    line-height: 120%;
  }

  &__wrapper {
    margin-top: 24px;

    @include small-desktop {
      margin-top: 20px;
    }
  }

  &__modal-text {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      font-size: 16px;
      letter-spacing: 0.16px;
    }
  }
}
</style>
