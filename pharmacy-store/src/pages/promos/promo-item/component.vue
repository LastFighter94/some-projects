<template>
  <div :class="b(true)">
    <img :src="promoItem.img" alt="" :class="b('promo-image')" />

    <div :class="b('description')">
      <div>
        <p :class="b('title')">{{ promoItem.title }}</p>
        <p :class="b('date')">{{ promoItem.date }}</p>
      </div>

      <div :class="b('action')">
        <NuxtLink :to="promoItem.path">
          <FormButton :size="ButtonSize.LARGE" :block="false">
            Подробнее
          </FormButton>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { PromoItemInfo } from '@/pages/promos/promo-item/model';
import { ButtonSize, FormButton } from '@/shared/ui/form/button';
import { useStyle } from '@/shared/lib/style';

defineProps({
  promoItem: {
    type: Object as PropType<PromoItemInfo>,
    default: () => {},
  },
});

const { b } = useStyle('promo-item');
</script>

<style scoped lang="scss">
$block: 'promo-item';

.#{$block} {
  &__promo-image {
    width: 100%;
    margin-bottom: 15px;
    @include desktop {
      max-width: 943px;
      margin-bottom: 35px;
    }
  }

  &__description {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__title {
    @include fontH4Regular;
    margin-bottom: 7px;

    @include tablet {
      @include fontMed34;
      font-weight: 400;
      margin-bottom: 17px;
    }
  }

  &__date {
    @include fontSmall(19px);

    @include tablet {
      @include fontRegular15;
    }
  }

  &__action {
    max-width: 188px;
    width: 100%;
  }
}
</style>
