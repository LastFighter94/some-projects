<template>
  <div :class="b()">
    <div :class="b('image-container')">
      <img :class="b('image')" :src="imageUrl" alt="image" />
    </div>
    <div :class="b('info')">
      <p :class="b('title')">{{ title }}</p>
      <p :class="b('price')">{{ price }} ₽</p>
      <UiButton
        v-if="!showProductCounter"
        :class="b('button')"
        :size="BtnSizes.Slim"
        :color="BtnColors.GhostLavender"
        name="В корзину"
        @click="count = 1"
      />
      <ButtonCount
        v-if="showProductCounter"
        v-model="count"
        :class="b('counter')"
        :min="0"
        :max="10"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { UiButton } from '~/shared/ui/ui-button/button';
import { ButtonCount } from '~/shared/ui/ui-button/button-count';
import { BtnSizes, BtnColors } from '~/shared/ui/ui-button/button/model';
import { useStyle } from '~/shared/lib/style';

defineProps<{
  imageUrl: string;
  title: string;
  price: number;
}>();

const count = ref(0);
const showProductCounter = computed(() => count.value > 0);

const { b } = useStyle('replacement-card');
</script>

<style scoped lang="scss">
$block: 'replacement-card';

.#{$block} {
  display: flex;
  gap: 17px;
  padding: 16px 0;

  &__title,
  &__price {
    color: color(dark-violet);
    font-size: 12px;
    font-weight: 600;
    line-height: 130%;
  }

  &__price {
    font-size: 14px;
    margin-top: 6px;
  }

  &__button {
    margin-top: 12px;
  }

  &__counter {
    width: 140px;
    height: 40px;
    margin-top: 12px;
  }
}
</style>
