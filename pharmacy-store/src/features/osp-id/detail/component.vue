<template>
  <div :class="b(true)">
    <div :class="b('head')">
      <h2 :class="b('title')">
        {{ getAvailabilityTitle }}
      </h2>
      <div :class="b('wrapper')">
        <p :class="b('description')">
          {{ getAvailabilityDescription }}
        </p>
        <div :class="b('action')">
          <div :class="b('action-item')">
            <UiIcon
              :name="IconName.LOCATION_GREY"
              :class="b('action-icon')"
              width="20"
              height="20"
            />
            <!--            <UiIcon-->
            <!--              v-else-->
            <!--              :name="IconName.COURIER"-->
            <!--              :class="b('action-icon')"-->
            <!--              width="24"-->
            <!--              height="24"-->
            <!--            />-->
            <p :class="b('action-text')">Аптеки поблизости</p>
          </div>
          <div :class="b('action-item')">
            <UiIcon
              :name="IconName.LIKE"
              :class="b('action-icon')"
              :width="iconSize"
              :height="iconSize"
            />
            <p :class="b('action-text')">
              {{
                isDefaultTheme
                  ? `Интернет-цена ${minPrice} ₽`
                  : `Цена ${minPrice} ₽`
              }}
            </p>
          </div>
        </div>
      </div>
    </div>
    <div :class="b('products')">
      <CatalogDetailItem
        v-for="(product, index) in pharmacies"
        :key="index"
        :data="product"
        :min-price="minPrice"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { computed, PropType } from 'vue';
import { CatalogDetailItem } from '@/features/osp-id/detail-item';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { PharmacyInfoItem } from '@/entities/product/model';
import { useCityStore } from '@/entities/city';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  minPrice: {
    type: String,
    default: '',
  },
  pharmacies: {
    type: Array as PropType<Array<PharmacyInfoItem>>,
    default: () => [],
  },
});

const cityStore = useCityStore();

const iconSize = computed(() => {
  return isDefaultTheme ? '20' : '24';
});

const getAvailabilityTitle = computed(() => {
  return cityStore.formTitleWithCity(
    isDefaultTheme
      ? `Цена на ${props.title} и доставка в аптеки 36,6`
      : `Цены на ${props.title} и наличие товара в аптеках ГОРЗДРАВ`,
    true,
  );
});

const getAvailabilityDescription = computed(() => {
  return isDefaultTheme
    ? 'Заберите заказ в любой ближайшей аптеке 36,6, А5 и других партнеров'
    : 'Заберите заказ в любой ближайшей аптеке ГОРЗДРАВ';
});
const { b } = useStyle('osp-id-detail');
</script>

<style scoped lang="scss">
$block: 'osp-id-detail';

.#{$block} {
  &__title {
    border-bottom: 1px solid color(grey-concrete);
    line-height: 30px;
    font-weight: 500;
    font-size: 22px;
  }
  &__action-item {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__action-icon {
    color: color(primary);
  }

  &__wrapper {
    border-bottom: 1px solid color(grey-concrete);
  }

  &__action-text {
    color: color(grey-nobel);
    line-height: 22px;
    font-size: 14px;
  }
}
.#{$block}--theme--366 {
  padding: 0 16px;

  @include tablet {
    padding: 0;
  }

  .#{$block} {
    &__title {
      padding: 23px 15px 40px 15px;

      @include tablet {
        font-size: 28px;
      }

      @include small-desktop {
        font-size: 36px;
      }
    }

    &__wrapper {
      padding: 15px;
    }

    &__description {
      margin-bottom: 10px;
      line-height: 19px;
      font-weight: 700;
    }

    &__action {
      @include tablet {
        display: flex;
        gap: 40px;
      }
    }

    &__action-item {
      padding: 5px 0;
    }
  }
}
.#{$block}--theme--gz {
  @include desktop {
    border: 1px solid color(grey-concrete);
  }

  .#{$block} {
    &__title {
      padding: 15px 10px;

      @include small-tablet {
        font-size: 28px;
        padding: 36px 10px 20px 10px;
      }

      @include small-desktop {
        padding: 20px 24px;
        font-size: 28px;
      }

      @include desktop {
        font-weight: 600;
        line-height: 48px;
        font-size: 34px;
      }
    }

    &__wrapper {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 15px 10px;

      @include small-tablet {
        padding: 20px 10px;
      }

      @include small-desktop {
        padding: 20px 24px;
      }
    }

    &__description {
      @include fontBoldRegular;
      line-height: 24px;
    }

    &__action {
      display: flex;
      flex-direction: column;
      gap: 10px;

      @include small-tablet {
        flex-direction: row;
        gap: 40px;
      }

      @include small-desktop {
        display: flex;
        align-items: center;
      }
    }

    &__action-text {
      @include small-desktop {
        font-size: 16px;
        color: color(black-dark);
      }
    }
  }
}
</style>
