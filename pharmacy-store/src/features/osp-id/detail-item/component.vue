<template>
  <div v-if="data && data.id" :class="b(true)">
    <div :class="b('location')">
      <p :class="b('id')">{{ getDetailText }} Аптека №{{ data.id }}</p>
      <p :class="b('location-name')">
        {{ data.address }}
      </p>
    </div>
    <div :class="b('details')">
      <div :class="b('metro')">
        <template v-if="data.metroName">
          <span
            v-if="data.metroColor"
            :class="b('metro-dot')"
            :style="`background-color: #${data.metroColor}`"
          />
          {{ data.metroName }}
        </template>
      </div>
      <p v-if="data?.distance" :class="b('distance')">
        {{
          data.distance > 1000
            ? `${data.distance / 1000} км`
            : `${data.distance} м`
        }}
      </p>
      <p :class="b('price')">
        <span v-if="!isDefaultTheme">Цена</span> {{ minPrice }} ₽
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { computed, PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { PharmacyInfoItem } from '@/entities/product/model';

defineProps({
  data: {
    type: Object as PropType<PharmacyInfoItem>,
    default: () => {},
  },
  minPrice: {
    type: String,
    default: '',
  },
});

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const getDetailText = computed(() => {
  return isDefaultTheme ? '36,6' : 'ГОРЗДРАВ';
});

const { b } = useStyle('catalog-detail-item');
</script>

<style scoped lang="scss">
$block: 'catalog-detail-item';

.#{$block} {
  border-bottom: 1px solid color(grey-concrete);

  @include tablet {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__details {
    @include tablet {
      display: grid;
      grid-template-areas: '. . .';
      grid-template-columns: 44% 28% 28%;
      max-width: 500px;
      width: 100%;
    }
  }

  &__location {
    padding: 5px 0;
  }

  &__location-name {
    font-size: 14px;
    color: color(grey-nobel);
    line-height: 20px;
  }

  &__id {
    font-size: 18px;
    line-height: 24px;
  }

  &__distance {
    margin-top: 10px;
    color: color(grey-nobel);
    padding: 5px 0;
    font-size: 14px;
  }

  &__price {
    padding: 5px 0;
  }

  &__metro {
    display: flex;
    align-items: center;
    gap: 4px;
    @include fontCapture();
  }

  &__metro-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    text-align: left;
  }
}
.#{$block}--theme--366 {
  padding: 20px 15px;

  .#{$block} {
    &__distance {
      @include tablet {
        margin-top: 0;
      }
    }

    &__location {
      min-width: 262px;
    }
  }
}
.#{$block}--theme--gz {
  padding: 20px 10px;

  @include small-desktop {
    padding: 20px 24px;
  }

  @include desktop {
    border-top: 1px solid color(grey-concrete);
  }

  .#{$block} {
    &__metro {
      display: flex;
      align-items: center;

      &-point {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        margin-right: 10px;
      }

      &-name {
        @include fontMedRegular;
      }
    }
    &__location {
      display: flex;
      flex-direction: column;

      @include small-desktop {
        gap: 12px;
      }
    }

    &__distance {
      margin-top: 0;
    }

    &__price {
      @include fontMedRegular;
      line-height: 19px;

      @include tablet {
        line-height: 24px;
      }
    }
  }
}
</style>
