<template>
  <UiContainer>
    <div :class="b()">
      <div v-if="Boolean(citySeoData)" :class="b('city-seo-data')">
        <h1 :class="b('seo-title')">
          Интернет-аптека 36,6 в {{ cityStore.formTitleWithCity('', true) }}
        </h1>
        <div :class="b('seo-description')">
          {{ citySeoData.description }}
        </div>
        <h2 :class="b('seo-title')">
          {{ citySeoData.block2title }}
        </h2>
        <div
          :class="b('seo-description')"
          v-html="citySeoData.block2description"
        />
        <div v-if="citySeoData.block3title" :class="b('seo-title')">
          {{ citySeoData.block3title }}
        </div>
        <div
          v-if="citySeoData.block3description"
          :class="b('seo-description')"
          v-html="citySeoData.block3description"
        />
      </div>
      <template v-else>
        <div
          v-for="(item, index) in homeSeo"
          :key="index"
          :class="b('content')"
        >
          <h1 v-if="isMainTitle(index)" :class="b('title')">
            {{ item.title }}
          </h1>
          <h2 v-else :class="b('title')">{{ item.title }}</h2>
          <p :class="b('text')">{{ item.text }}</p>
          <p :class="b('text')">{{ item.textUnder }}</p>
          <ul v-if="item.list" :class="b('list')">
            <li v-for="(el, idx) in item.list" :key="idx" :class="b('text')">
              {{ el }}
            </li>
          </ul>
        </div>
      </template>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { UiContainer } from '@/shared/ui/blocks/container';
import { homeSeo } from '@/pages/home/components/366/seo/model';
import { useStyle } from '@/shared/lib/style';
import { useCityStore } from '@/entities/city';
import { seoCityDataGz } from '@/pages/home/components/subscription/model.ts';

const cityStore = useCityStore();

const citySeoData = computed(() => {
  return seoCityDataGz[cityStore.cityPrefix];
});

function isMainTitle(index: number) {
  return index === 0;
}

const { b } = useStyle('home-seo');
</script>

<style scoped lang="scss">
$block: 'home-seo';

.#{$block} {
  display: block;
  padding: 0 16px;

  @include tablet {
    padding: 0;
  }

  &__content {
    &:first-child .#{$block}__title {
      font-size: 20px;
      font-weight: 700;
      margin-top: 0;
      margin-bottom: 10px;
    }

    &:last-child .#{$block}__text {
      margin-top: 10px;
    }
  }

  &__title {
    font-size: 28px;
    font-weight: 500;
    line-height: 1.2;
    color: color(grey-nobel);
    margin: 20px 0 5px 0;
  }

  &__text {
    font-size: 15px;
    color: color(grey-nobel);
    line-height: 22px;

    @include small-desktop {
      font-size: 16px;
      line-height: 24px;
    }
    &::marker {
      color: color(primary);
    }
  }

  &__list {
    padding-left: 20px;
  }

  &__city-seo-data {
    margin-top: 20px;
  }

  &__seo-title {
    color: #999;
    font-size: 20px;
    font-weight: 500;
    line-height: 24px;
    margin-bottom: 20px;
    margin-top: 20px;

    @include small-desktop {
      font-size: 28px;
    }
  }

  &__seo-description {
    color: #999;
    font-size: 14px;
    line-height: 19px;

    @include small-desktop {
      font-size: 16px;
    }

    & :deep(ul) {
      margin: 15px 0;
      padding: 0;
      list-style-type: none;
    }

    & :deep(li:before) {
      width: 5px;
      height: 5px;
      background: color(primary);
      content: ' ';
      display: inline-block;
      margin-right: 10px;
      margin-top: -3px;
      vertical-align: middle;
      line-height: inherit;
      -moz-border-radius: 50%;
      -webkit-border-radius: 50%;
      border-radius: 50%;
    }
  }
}
</style>
