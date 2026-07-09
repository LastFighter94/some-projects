<template>
  <div :class="b(true, { secondary: !checkView })">
    <div
      v-if="headerTitles.length"
      :class="b('header')"
      :style="{
        gridTemplateColumns: gridTemplateColumns ? gridTemplateColumns : '',
      }"
    >
      <p
        v-for="(headerItem, key) in headerTitles"
        :key="key"
        :class="b('header-item')"
      >
        {{ headerItem }}
      </p>
    </div>
    <div ref="refListItems">
      <div
        :class="
          b('wrapper-desktop', { 'wrapper-desktop-secondary': !checkView })
        "
      >
        <slot name="list-wrapper-desktop" :displayed-items="displayedItems" />
      </div>
      <div
        :class="b('wrapper-mobile', { 'wrapper-mobile-secondary': !checkView })"
      >
        <slot name="list-wrapper-mobile" :displayed-items="displayedItems" />
      </div>
    </div>
    <UiPagination
      v-model:page="activePage"
      :total-pages="totalPages"
      :class="b('pagination', true)"
      @update:page="onChangePage"
    />

    <div v-if="!checkView" :class="b('choose-pharmacy')">
      <div :class="b('description')">
        <UiIcon
          :name="IconName.SELECT_PHARMACY"
          width="147"
          height="94"
          is-filled
        />
        <p>Выберите аптеку слева что бы увидеть наличие товаров</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts" generic="T extends FeatureMapPharmacy">
import { computed, PropType, ref } from 'vue';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { FeatureMapView, FeatureMapPharmacy } from '@/features/map/model';
import { useStyle } from '@/shared/lib/style';
import { UiPagination } from '@/shared/ui/pagination';
import { arraylimitOffset } from '@/shared/lib/formatter/array-limiter';
import { scrollToElement } from '@/shared/lib/scroll-to-element';

const props = defineProps({
  pharmacies: {
    type: Array as PropType<Array<T>>,
    default: () => [],
  },
  headerTitles: {
    type: Array<string>,
    default: () => [],
  },
  gridTemplateColumns: {
    type: String,
    default: '',
  },
  secondaryView: {
    type: String as PropType<FeatureMapView>,
    default: FeatureMapView.DEFAULT,
  },
});

const countPerPage = 10;
const activePage = ref(1);
const refListItems = ref<HTMLDivElement | null>(null);

const totalPages = computed(() => {
  return Math.ceil(props.pharmacies.length / countPerPage);
});

const displayedItems = computed(() => {
  return arraylimitOffset(
    props.pharmacies,
    countPerPage,
    countPerPage * (activePage.value - 1),
  );
});

const checkView = computed(() => {
  return props.secondaryView === FeatureMapView.DEFAULT;
});

defineEmits(['showOnMap']);

const { b } = useStyle('product-list-section');

function onChangePage() {
  if (refListItems.value) {
    scrollToElement(refListItems.value, -40);
  }
}
</script>

<style scoped lang="scss">
$block: product-list-section;

.#{$block} {
  &__wrapper-desktop {
    display: none;

    @include small-desktop {
      display: block;
    }

    &--wrapper-desktop-secondary {
      overflow-y: scroll;
      height: calc(100vh - 215px);
      margin-top: 30px;

      @include small-desktop {
        margin-top: 70px;
      }
    }
  }

  &__wrapper-mobile {
    @include small-desktop {
      display: none !important;
    }

    &--wrapper-mobile-secondary {
      padding-top: 50px;
    }
  }

  &--secondary {
    width: 100%;
    background: color(white-light) !important;

    @include tablet {
      border-top: 1px solid color(grey-whisper);
    }

    @include small-desktop {
      position: relative;
    }
  }

  &__choose-pharmacy {
    display: none;

    @include small-desktop {
      position: absolute;
      display: flex;
      max-width: 437px;
      width: 100%;
      justify-content: center;
      align-items: center;
      border-left: 1px solid color(grey-whisper);
      right: 0;
      top: 0;
      bottom: 0;
    }
  }

  &__description {
    max-width: 300px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 20px;
  }
}

.#{$block}--theme--gz {
  margin-top: 20px;

  .#{$block} {
    &__header {
      display: none;
      @include small-desktop {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
        gap: 20px;
        padding: 0 20px;
      }

      @include small-desktop {
        grid-template-columns: 1fr 1fr 80px 160px 1fr;
      }
    }

    &__wrapper-mobile {
      overflow-y: scroll;
      scrollbar-color: color(primary) color(primary);
    }

    &__header-item {
      color: color(mine-shaft);
      font-size: 16px;
      font-weight: 500;
      line-height: 24px;
      width: 100%;
    }

    &__pagination {
      margin: 12px 0;
      display: none;
      @include small-desktop {
        display: flex;
        margin: 20px 0 0 0;
      }
    }
  }
}

.#{$block}--theme--366 {
  background: color(grey-wild-sand);
  margin-top: 20px;

  @include tablet {
    padding: 8px 20px 12px 20px;
  }
  .#{$block} {
    &__wrapper-desktop {
      display: none;

      @include small-desktop {
        display: block;
      }
    }
    &__wrapper-mobile {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-top: 20px;
    }

    &__header {
      display: none;

      @include tablet {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
        gap: 20px;
        padding: 0 20px;
        margin-bottom: 8px;
      }

      @include small-desktop {
        grid-template-columns: 1fr 1fr 80px 120px 1fr;
      }
    }

    &__header-item {
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
      width: 100%;
    }

    &__pagination {
      margin: 12px 0;
      @include tablet {
        margin: 20px 0 0 0;
      }
    }
  }
}
</style>
