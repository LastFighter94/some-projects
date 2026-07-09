<template>
  <UiContainer>
    <div :class="b()">
      <div v-if="Boolean(citySeoData)" :class="b('city-seo-data')">
        <h1 :class="b('seo-title')">
          Интернет-аптека в {{ cityStore.formTitleWithCity('', true) }}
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
        <h2 v-if="citySeoData.block3title" :class="b('seo-title')">
          {{ citySeoData.block3title }}
        </h2>
        <div
          v-if="citySeoData.block3description"
          :class="b('seo-description')"
          v-html="citySeoData.block3description"
        />
      </div>
      <template v-else>
        <div :class="b('introduction')">
          <h1 :class="b('introduction-title')">
            {{ homeSubscriptionData.introduction.title }}
          </h1>
          <p :class="b('introduction-text')">
            {{ homeSubscriptionData.introduction.text }}
          </p>
        </div>
        <div :class="b('block')">
          <div :class="b('content')">
            <h2 :class="b('assortment-title')">
              {{ homeSubscriptionData.assortment.title }}
            </h2>
            <p :class="b('text')">
              {{ homeSubscriptionData.assortment.textBeforeList }}
            </p>
            <p :class="b('list-title')">
              {{ homeSubscriptionData.assortment.titleList }}
            </p>
            <ul :class="b('list')">
              <li
                v-for="(item, index) in homeSubscriptionData.assortment.list"
                :key="index"
              >
                {{ item }}
              </li>
            </ul>
            <p :class="b('text')">
              {{ homeSubscriptionData.assortment.textAfterList }}
            </p>
          </div>
          <div>
            <div :class="b('content')">
              <h2 :class="b('booking-title')">
                {{ homeSubscriptionData.booking.title }}
              </h2>
              <p :class="b('text')">{{ homeSubscriptionData.booking.text }}</p>
            </div>
            <div :class="b('content')">
              <h2 :class="b('gz-line-title')">
                {{ homeSubscriptionData.gzLine.title }}
              </h2>
              <p :class="b('text')">
                {{ homeSubscriptionData.gzLine.textBeforeList }}
              </p>
              <ul>
                <li
                  v-for="(item, index) in homeSubscriptionData.gzLine.list"
                  :key="index"
                >
                  {{ item }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </template>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { UiContainer } from '@/shared/ui/blocks/container';
import {
  homeSubscriptionData,
  seoCityData366,
} from '@/pages/home/components/subscription/model';
import { useStyle } from '@/shared/lib/style';
import { useCityStore } from '@/entities/city';

const cityStore = useCityStore();
const { b } = useStyle('home-subscription');

const citySeoData = computed(() => {
  return seoCityData366[cityStore.cityPrefix];
});
</script>

<style scoped lang="scss">
$block: 'home-subscription';

.#{$block} {
  margin: 32px 0;
  padding: 0 16px;

  @include tablet {
    padding: 0;
  }

  &__introduction-title {
    @include fontBoldH4;
    line-height: 24px;
  }

  &__text {
    margin-bottom: 32px;
  }

  &__list {
    margin-bottom: 32px;
  }

  &__introduction-text {
    margin: 32px 0;
    font-size: 16px;
    font-weight: 400;
    line-height: 24px;
  }

  &__block {
    @include small-desktop {
      display: flex;
      gap: 24px;
    }
  }

  &__content {
    font-size: 16px;
    font-weight: 400;
    line-height: 24px;
  }

  &__assortment-title {
    @include fontMedH3;
    line-height: normal;
    margin-bottom: 20px;

    @include small-desktop {
      line-height: 24px;
    }
  }

  &__booking-title {
    padding: 24px 0 20px 0;
    font-size: 20px;
    font-weight: 500;
    line-height: 28px;

    @include small-desktop {
      padding: 0 0 20px 0;
    }
  }

  &__gz-line-title {
    padding: 0 0 20px 0;
    font-size: 20px;
    font-weight: 500;
    line-height: 28px;
  }

  &__city-seo-data {
    margin-top: 20px;
  }

  &__seo-title {
    color: #030303;
    font-size: 20px;
    font-weight: 500;
    line-height: 24px;
    margin-bottom: 20px;
    margin-top: 20px;

    @include small-desktop {
      font-size: 24px;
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
      background: #00997b;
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
