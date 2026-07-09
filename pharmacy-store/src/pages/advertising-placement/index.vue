<template>
  <div :class="b(true)">
    <UiBreadcrumbs :list="getBreadCrumbs" />

    <UiContainer>
      <div :class="b('content')">
        <p :class="b('title')">{{ getTitle }}</p>
        <p v-if="isDefaultTheme" :class="b('sub-title')">
          Продвижение товаров в Интернете и розничной сети 36,6
        </p>
        <p v-if="isDefaultTheme" :class="b('question-text')">
          По всем вопросам размещения рекламы обращайтесь:
        </p>
        <p v-else :class="b('question-text')">
          По вопросам размещения рекламы обращайтесь:
        </p>
        <span :class="b('info')">
          <a href="mailto:zolina.t.o@366.ru" :class="b('mail')">
            zolina.t.o@366.ru
          </a>
          Золина Татьяна Олеговна - ведущий менеджер интернет-проекта
        </span>
        <span :class="b('info')">
          <a href="mailto:gurina.l.g@366.ru" :class="b('mail')">
            gurina.l.g@366.ru
          </a>
          Гурина Людмила Георгиевна - менеджер интернет-проекта
        </span>
      </div>
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRequestURL, useRuntimeConfig } from 'nuxt/app';
import { UiContainer } from '@/shared/ui/blocks/container';
import { UiBreadcrumbs, Breadcrumb } from '@/shared/ui/breadcrumbs';
import { useStyle } from '@/shared/lib/style';
import { routerPath } from '@/router';
import { seoConfig } from '@/shared/config';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const pageUrl = useRequestURL();

const getBreadCrumbs = ref<Breadcrumb[]>([
  {
    name: 'Главная',
    link: routerPath.index(),
  },
  {
    name: 'Размещение рекламы',
  },
]);

const getTitle = computed(() => {
  return isDefaultTheme
    ? 'Размещение рекламы'
    : 'Сеть аптек ГОРЗДРАВ предлагает широкий набор инструментов для продвижения товаров в розничной сети и Интернете';
});

useSeoMeta(seoConfig.advertisingPlacementPage(pageUrl));
const { b } = useStyle('advertising-placement');
</script>

<style scoped lang="scss">
$block: 'advertising-placement';

.#{$block} {
  @include fontCapture(19px);

  @include tablet {
    @include fontRegular15;
  }

  @include desktop {
    @include fontRegular;
  }

  &__question-text {
    margin-bottom: 25px;
  }

  &__info {
    display: block;
    padding: 5px 0;
  }

  &__mail {
    text-decoration: none;
    color: color(primary);

    @include hover {
      color: color(secondary);
    }
  }
}

.#{$block}--theme--366 {
  margin-bottom: 60px;
  .#{$block} {
    &__content {
      padding: 0 30px;

      @include small-tablet {
        padding: 20px 30px;
      }
    }

    &__title {
      @include fontH2;
      margin-bottom: 10px;
    }

    &__sub-title {
      font-weight: 700;
      margin-bottom: 10px;
    }
  }
}

.#{$block}--theme--gz {
  margin-bottom: 25px;

  @include tablet {
    margin-bottom: 60px;
  }
  .#{$block} {
    &__title {
      @include fontMedH3Little;
      margin-bottom: 25px;

      @include tablet {
        @include fontMedH2;
        line-height: 30px;
        margin-bottom: 30px;
      }

      @include desktop {
        @include fontMed34;
        line-height: normal;
      }
    }

    &__content {
      border: 1px solid color(grey-concrete);
      padding: 10px 16px;

      @include tablet {
        margin: 0 -20px;
        padding: 20px;
      }

      @include small-desktop {
        margin: 0;
        padding: 20px 24px;
      }
    }
  }
}
</style>
