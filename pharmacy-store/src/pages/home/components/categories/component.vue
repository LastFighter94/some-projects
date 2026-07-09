<template>
  <UiContainer :with-paddings="false">
    <UtilityReel :class="b(true)" drag-to-scroll scroll-to-clicked-element>
      <div :class="b('categories')">
        <div
          v-for="(tab, index) in tabs"
          :key="index"
          is-tab-item
          :class="b('category', { active: activeIndex === index })"
        >
          <p :class="b('item')" @click="$emit('change-tab', index)">
            {{ tab.title }}
          </p>
        </div>
      </div>
    </UtilityReel>
  </UiContainer>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { UiContainer } from '@/shared/ui/blocks/container';
import { UtilityReel } from '@/shared/ui/utility/reel';
import { useStyle } from '@/shared/lib/style';
import { ProductTabForMainPage } from '@/pages/home/components/medicines/model.ts';

defineProps({
  tabs: {
    type: Array as PropType<ProductTabForMainPage[]>,
    default: () => [],
  },
  activeIndex: {
    type: Number,
    default: 0,
  },
});
defineEmits(['change-tab']);

const { b } = useStyle('home-categories');
</script>

<style scoped lang="scss">
$block: 'home-categories';

.#{$block} {
  &__categories {
    display: flex;
  }

  &__item {
    font-size: 14px;
    line-height: 20px;
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__categories {
      margin: 12px 0;
      gap: 12px;

      @include small-desktop {
        margin: 20px 0;
      }
    }

    &__category {
      padding: 9px 20px;
      border-radius: 66px;
      border: 1px solid color(grey-whisper);

      &--active {
        border: 2px solid color(primary);

        .#{$block}__item {
          color: color(primary);
          font-weight: 700;
        }
      }

      @include hover {
        background: color(grey-concrete);
      }
    }

    &__item {
      font-weight: 400;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__categories {
      margin: 20px 16px 16px 16px;
      gap: 16px;

      @include small-desktop {
        margin: 44px 28px 16px 24px;
      }

      @include desktop {
        margin: 44px 28px 16px 28px;
      }
    }

    &__category {
      padding: 10px 16px;
      border-radius: 6px;
      background: color(special-bg);
      cursor: pointer;

      &--active {
        background: color(primary);

        .#{$block}__item {
          color: color(white-light);
        }
      }
    }

    &__item {
      font-weight: 500;
      letter-spacing: 0.2px;
      color: color(primary);
    }
  }
}
</style>
