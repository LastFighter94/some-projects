<template>
  <div :class="b(true)">
    <p :class="b('title')">
      Ответственное лицо за размещение на сайте и в приложении информации о
      лекарственных препаратах:
    </p>

    <div :class="b('personal-information')">
      <img :src="PersonImage" alt="" :class="b('image')" />

      <div :class="b('person-data')">
        <p v-for="(item, index) in getResponsiblePersonData" :key="index">
          <span :class="b('description')">{{ item.title }}</span>

          {{ item.description }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { computed } from 'vue';
import {
  responsiblePersonData366,
  responsiblePersonDataGz,
} from '@/pages/about-us/components/responsible-person-card/model';
import PersonImage from '@/public/about-us/responsible-person.jpg';
import { useStyle } from '@/shared/lib/style';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const getResponsiblePersonData = computed(() => {
  return isDefaultTheme ? responsiblePersonData366 : responsiblePersonDataGz;
});

const { b } = useStyle('responsible-person-card');
</script>

<style scoped lang="scss">
$block: 'responsible-person-card';

.#{$block} {
  &__image {
    width: 220px;
    height: 230px;
  }

  &__personal-information {
    display: flex;
    flex-direction: column;
    gap: 10px;

    @include tablet {
      flex-direction: row;
      padding-bottom: 20px;
      border-bottom: 1px solid color(grey-whisper);
    }
  }

  &__person-data {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__title {
      @include fontH2;
      line-height: 34px;
      margin-bottom: 10px;
    }

    &__image {
      border-radius: 10px;
    }

    &__description {
      @include fontMedH4;
      font-weight: 700;
    }

    &__person-data {
      @include fontRegH4;
    }

    &__personal-information {
      @include tablet {
        max-width: max-content;
      }
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__title {
      @include fontH4;
      margin-bottom: 20px;

      @include small-desktop {
        @include fontMedH3;
        margin-bottom: 30px;
      }
    }

    &__description {
      @include fontBoldH4;
      line-height: 24px;
    }

    &__person-data {
      @include fontH4Regular;
    }
  }
}
</style>
