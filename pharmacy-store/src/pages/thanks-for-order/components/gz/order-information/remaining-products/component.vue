<template>
  <div :class="b()">
    <div :class="b('head')">
      <div :class="b('head-text')">
        <div :class="b('basket')">
          <UiIcon
            :name="IconName.BASKET"
            :class="b('icon')"
            width="24"
            height="24"
          />
        </div>
        <p>[MOCK] В корзине осталось 99999 неоформленых товара</p>
      </div>

      <div :class="b('actions')">
        <FormButton
          :style-type="ButtonStyle.BORDER"
          :block="true"
          @click="openRemainingProducts"
        >
          {{ isProductsVisible ? 'Скрыть товары' : 'Показать товары' }}
        </FormButton>
        <FormButton :block="true">Оформить заказ</FormButton>
      </div>
    </div>

    <div v-if="isProductsVisible" :class="b('products')">
      here will be remaining products
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { ButtonStyle, FormButton } from '@/shared/ui/form/button';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { useStyle } from '@/shared/lib/style';

const isProductsVisible = ref(false);

function openRemainingProducts() {
  isProductsVisible.value = !isProductsVisible.value;
}

const { b } = useStyle('remaining-products');
</script>

<style scoped lang="scss">
$block: 'remaining-products';

.#{$block} {
  padding: 16px 16px 0 16px;
  margin: 0 -16px 40px -16px;
  border-top: 1px solid color(grey-concrete);
  border-bottom: 1px solid color(grey-concrete);

  &__head {
    display: flex;
    flex-direction: column;
    gap: 16px;
    margin-bottom: 16px;

    @include small-desktop {
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
    }
  }
  &__icon {
    color: color(primary);
  }

  &__head-text {
    display: flex;
    align-items: center;
    gap: 16px;
    @include fontH4;

    @include small-desktop {
      @include fontMedH3;
    }
  }

  &__basket {
    padding: 8px;
    border-radius: 8px;
    background: color(blue-gray-fon);
  }

  &__actions {
    display: flex;
    gap: 8px;
    max-width: 440px;
    width: 100%;
    height: max-content;
  }
}
</style>
