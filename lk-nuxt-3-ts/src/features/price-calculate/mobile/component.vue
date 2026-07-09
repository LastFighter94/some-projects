<template>
  <div :class="b('mobile-price-calculation')">
    <div>
      <UiSpinLoader v-if="props.isLoadingPrice" :size="30" />

      <template v-else>
        <span :class="b('mobile-price-calculation--total-text')">Итого</span>
        <p :class="b('mobile-price-calculation--price-text')">
          {{ extrasStore.getTotalPrice }}Р
        </p>
      </template>
    </div>

    <UiButton
      :color="BtnColors.Primary"
      :name="btnText"
      :width="'fit-content'"
      @click="emit('continueAction')"
    />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { UiSpinLoader } from '~/shared/ui/spin-loader';
import { useExtrasStore } from '~/entities/stores/extrasStore/store.ts';
import { BtnColors } from '~/shared/ui/button/model.ts';
import { UiButton } from '~/shared/ui/button';

const emit = defineEmits(['continueAction']);

const props = defineProps<{
  isLoadingPrice: boolean;
  btnText: string;
}>();

const extrasStore = useExtrasStore();

const { b } = useStyle('price-calculate-desktop');
</script>

<style lang="scss" scoped>
$block: 'price-calculate-desktop';

.#{$block} {
  &__mobile-price-calculation {
    display: flex;
    justify-content: space-between;
    margin: 0 -12px;
    background-color: color('white');
    align-items: center;
    position: fixed;
    bottom: 66px;
    z-index: 100;
    width: 100%;
    padding: 20px;

    @include tablet {
      bottom: 10px;
      margin: 0 -24px;
      width: calc(100% - 296px);
      // уменьшаем на ширину меню (288px + 8px margin)
    }

    @include desktop {
      display: none;
    }

    &--total-text {
      color: color('base-secondary');
      font-size: 12px;
      font-style: normal;
      font-weight: 400;
      line-height: 140%; /* 16.8px */
      letter-spacing: 0.1px;
    }

    &--price-text {
      font-size: 20px;
      font-style: normal;
      font-weight: 700;
      line-height: 120%; /* 24px */
      letter-spacing: -0.24px;
      color: color('base-color');
    }
  }
}
</style>
