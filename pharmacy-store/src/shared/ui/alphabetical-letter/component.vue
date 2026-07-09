<template>
  <div :class="b(true)">
    <p v-if="value?.letter" :class="b('title')">
      {{ value.letter }}
    </p>
    <div
      v-if="value?.products"
      :class="b('medicines', { 'one-line': oneLine })"
    >
      <NuxtLink
        v-for="(product, index) in value.products"
        v-show="showProduct[index]"
        :key="product.name + index"
        :class="b('medicine-name')"
        :to="product.link"
      >
        {{ product.name }}
      </NuxtLink>
    </div>
    <p v-if="isShowMoreText" :class="b('more')" @click="showAll">
      {{ getShowMoreText }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, PropType, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useStyle } from '@/shared/lib/style';
import { AlphabetLetterSection } from './model.ts';
import { isBrowser } from '@/shared/lib/browser';
import { BREAKPOINTS } from '@/shared/config';

const props = defineProps({
  value: {
    type: Object as PropType<AlphabetLetterSection | null>,
    default: () => null,
  },
  maxMobileVisibilityLen: {
    type: Number,
    default: 4,
  },
  oneLine: {
    type: Boolean,
    default: false,
  },
});

const { t } = useI18n();
const show = ref<boolean>(false);
const innerWidth = ref<number>(isBrowser() ? window.innerWidth : 0);
const isPseudoMobile = computed<boolean>(
  () => innerWidth.value <= BREAKPOINTS.TABLET,
);
const isShowMoreText = computed<boolean>(
  () => (props.value?.products?.length || 0) > props.maxMobileVisibilityLen,
);
const showProduct = computed<boolean[]>(() =>
  (props.value?.products || []).map((value, index) =>
    import.meta.client &&
    isShowMoreText.value &&
    isPseudoMobile.value &&
    !show.value
      ? index + 1 <= props.maxMobileVisibilityLen
      : true,
  ),
);
const getShowMoreText = computed(() => {
  return show.value ? t('common.hide') : t('common.showAll');
});

function showAll(): void {
  show.value = !show.value;
}
function onResize() {
  innerWidth.value = window.innerWidth;
}

if (import.meta.dev) {
  onMounted(() => {
    window.addEventListener('resize', onResize);
  });

  onBeforeUnmount(() => {
    window.removeEventListener('resize', onResize);
  });
}

const { b } = useStyle('alphabet-letter');
</script>

<style scoped lang="scss">
$block: 'alphabet-letter';

.#{$block} {
  border-top: 1px solid color(grey-concrete);

  @include desktop {
    display: flex;
  }

  &__title {
    font-size: 14px;
    color: #c5c5c5;

    @include tablet {
      font-size: 24px;
      line-height: 22px;
    }

    @include desktop {
      max-width: 205px;
      width: 100%;
    }
  }

  &__medicine-name {
    color: color(primary);
    font-size: 14px;
    line-height: 20px;
    padding: 6px 0;
    text-overflow: ellipsis;
    overflow: hidden;
    text-decoration: none;

    @include tablet {
      font-size: 15px;
    }

    @include desktop {
      font-size: 16px;
    }

    @include hover {
      color: color(secondary);
    }
  }

  &__medicines {
    display: grid;
    width: 100%;
    column-gap: 10px;
    grid-template-columns: repeat(2, 1fr);

    @include tablet {
      grid-template-columns: repeat(5, 1fr);
    }
  }

  &__medicines--one-line {
    grid-template-columns: 1fr;
  }

  &__more {
    color: color(primary);
    font-weight: 700;
    font-size: 14px;
    margin-left: 5px;

    @include tablet {
      display: none;
    }
  }
}

.#{$block}--theme--gz {
  padding: 20px 10px;

  @include tablet {
    margin: 0 -20px;
    padding: 20px;
  }

  @include small-desktop {
    margin: 0;
    padding: 30px 20px;
  }

  .#{$block} {
  }
}

.#{$block}--theme--366 {
  padding: 20px 15px;

  .#{$block} {
  }
}
</style>
