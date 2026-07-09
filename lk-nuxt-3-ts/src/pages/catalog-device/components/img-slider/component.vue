<template>
  <div :class="b()">
    <!-- MAIN SLIDE -->
    <div :class="b('window')">
      <div
        :class="b('track')"
        :style="{ transform: `translateX(-${currentIndex * 100}%)` }"
      >
        <div
          v-for="(item, index) in gadgetImages"
          :key="index"
          :class="b('slide')"
        >
          <img :src="item.url" alt="" />
        </div>
      </div>

      <!-- NAV -->
      <button type="button" :class="b('nav', { prev: true })" @click="prev">
        ‹
      </button>

      <button type="button" :class="b('nav', { next: true })" @click="next">
        ›
      </button>
    </div>

    <div v-if="tagsArr" :class="b('tags')">
      <UiTag
        v-for="tag in tagsArr"
        :key="tag.text"
        :text="tag.text"
        :icon="tag.icon"
        :color="tag.color"
      />
    </div>

    <!-- THUMBS -->
    <ul :class="b('thumbs')">
      <li
        v-for="(item, index) in gadgetImages"
        :key="index"
        :class="b('thumb', { active: index === currentIndex })"
        @click="goTo(index)"
      >
        <img :src="item.url" alt="img" />
      </li>
    </ul>

    <!-- DOTS -->
    <ul :class="b('dots')">
      <li
        v-for="(_, index) in gadgetImages"
        :key="index"
        :class="b('dot', { active: index === currentIndex })"
        @click="goTo(index)"
      />
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '~/shared/lib/style.js';
import { type TagData } from '~/pages/catalog-device/components/img-slider/model.js';
import { UiTag } from '~/shared/ui/tag/index.js';
import type { ImageUrl } from '~/entities/commonTypes.ts';

const { gadgetImages, tagsArr } = defineProps<{
  tagsArr?: TagData[];
  gadgetImages: ImageUrl[];
}>();

const currentIndex = ref(0);

const next = () => {
  currentIndex.value = (currentIndex.value + 1) % gadgetImages.length;
};

const prev = () => {
  currentIndex.value =
    (currentIndex.value - 1 + gadgetImages.length) % gadgetImages.length;
};

const goTo = (index: number) => {
  currentIndex.value = index;
};

const { b } = useStyle('catalog-device-img-slider');
</script>

<style scoped lang="scss">
$block: 'catalog-device-img-slider';

.#{$block} {
  width: 100%;

  &__window {
    position: relative;
    overflow: hidden;
    height: 383px;
    border-radius: 8px;
  }

  &__track {
    display: flex;
    height: 100%;
    transition: transform 0.4s ease;
  }

  &__slide {
    min-width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;

    img {
      height: 100%;
      object-fit: contain;
    }
  }

  &__nav {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background: rgba(255, 255, 255, 0.8);
    border: none;
    cursor: pointer;
    font-size: 24px;
    width: 30px;
    height: 30px;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 50%;

    &--prev {
      left: 8px;
    }

    &--next {
      right: 8px;
    }
  }

  &__thumbs {
    gap: 8px;
    margin-top: 12px;
    list-style: none;
    padding: 0;
    display: none;
    overflow-y: hidden;

    @include desktop {
      display: flex;
      width: 100%;
      overflow: auto;
    }
  }

  &__thumb {
    cursor: pointer;
    border: 2px solid transparent;
    height: 64px;

    &--active {
      border-color: color('bg-menu');
      border-radius: 10px;

      > img {
        border-color: color('bg-menu');
        border-radius: 10px;
      }
    }

    img {
      height: 60px;
    }
  }

  &__dots {
    display: flex;
    gap: 4px;
    margin-top: 8px;
    list-style: none;
    padding: 0;

    @include desktop {
      display: none;
    }
  }

  &__dot {
    flex: 1;
    height: 6px;
    background: color('bg-neutral-muted');
    border-radius: 2px;
    cursor: pointer;

    &--active {
      background: color('bg-menu');
    }
  }

  &__tags {
    display: flex;
    margin-top: 8px;
  }
}
</style>
