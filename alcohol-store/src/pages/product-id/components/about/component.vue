<template>
  <div :class="b()">
    <h1 :class="b('top')">О товаре</h1>

    <div v-for="item in items" :key="item.name" :class="b('blocks')">
      <p v-if="item.name" :class="b('title')">{{ item.name }}</p>
      <p v-if="item.value" :class="b('text')">{{ item.value }}</p>

      <div v-if="item.icons" :class="b('icons-block')">
        <img
          v-for="icon in item.icons"
          :key="icon.image"
          :class="b('image')"
          :src="icon.image"
          alt="image"
        />
      </div>

      <div v-if="item.rectangle" :class="b('taste-block')">
        <div
          v-for="(rectangle, idx) in item.rectangle"
          :key="rectangle.text"
          :class="b('taste-block-left')"
        >
          <div :class="b('rectangle')">
            <div
              :style="{ width: `${rectangle.value}%` }"
              :class="b('hidden')"
            />
          </div>

          <p :class="b('rectangle-text')">
            {{ rectangle.text }}
            <UiTooltip
              :id="`${item.name}-${idx}`"
              :text="rectangle.description"
              :text-mobile="rectangle.description"
            />
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { UiTooltip } from '~/shared/ui/tooltip';
import { useStyle } from '~/shared/lib/style';
import type { IAttributeData } from '~/pages/product-id/model';

defineProps<{
  items: IAttributeData[];
}>();

const { b } = useStyle('product-about');
</script>

<style scoped lang="scss">
$block: 'product-about';

.#{$block} {
  margin-top: 40px;

  @include tablet {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-areas:
      'color taste'
      'aroma aroma'
      'profile pairing'
      'profile serving';
    gap: 12px;
  }

  &__top {
    margin-bottom: 24px;
    color: color(dark-violet);
    font-size: 24px;
    font-weight: 700;
    line-height: 120%;
    @include tablet {
      display: none;
    }
  }

  &__blocks {
    margin-bottom: 8px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding: 16px;
    gap: 20px;
    border-radius: 16px;
    background: color(light-grey);

    @include tablet {
      margin-bottom: 0;
      padding: 24px;
      gap: 12px;

      &:nth-of-type(1) {
        grid-area: color;
      }
      &:nth-of-type(2) {
        grid-area: taste;
      }
      &:nth-of-type(3) {
        grid-area: aroma;
      }
      &:nth-of-type(4) {
        grid-area: profile;
      }
      &:nth-of-type(5) {
        grid-area: pairing;
      }
      &:nth-of-type(6) {
        grid-area: serving;
      }
    }
  }

  &__title {
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;
  }

  &__text {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;
    white-space: pre-line;
  }

  &__taste-block {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 12px;

    &-left {
      display: flex;
      align-items: center;
      gap: 12px;
    }
  }

  &__rectangle {
    position: relative;
    min-width: 171px;
    height: 4px;
    background-color: color(whisper-gray);
    border-radius: 2px;

    @include tablet {
      max-width: 367px;
      width: 100%;
    }

    &-text {
      display: flex;
      align-items: center;
      gap: 4px;
      color: color(dark-violet);
      font-size: 14px;
      font-weight: 600;
      line-height: 130%;

      @include tablet {
        font-size: 16px;
        font-weight: 500;
        line-height: 140%;
        width: 44%;
      }
    }
  }

  &__hidden {
    position: absolute;
    height: 4px;
    background-color: color(amethyst-purple);
    border-radius: 2px;
  }

  &__icons-block {
    display: flex;
    gap: 12px;
  }

  &__image {
    width: 36px;
    height: 36px;
  }
}
</style>
