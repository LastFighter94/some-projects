<template>
  <div :class="b(true)">
    <UiBreadcrumbs :list="breadCrumbs" />

    <UiContainer>
      <div :class="b('content')">
        <img :src="LOGO" alt="" loading="lazy" :class="b('logo')" />

        <h1 v-if="isGzTheme" :class="b('title')">
          {{ $t('topManagement.topManagementGZ') }}
        </h1>

        <ul :class="b('managers-list')">
          <li
            v-for="manager in managersList"
            :key="manager.name"
            :class="b('manager')"
          >
            <div :class="b('title-side')">
              <h2 :class="b('name')">{{ manager.name }}</h2>
              <h3
                v-for="position in manager.position"
                :key="position"
                :class="b('position')"
              >
                {{ position }}
              </h3>
              <img
                :src="manager.icon"
                alt=""
                loading="lazy"
                :class="b('manager-photo')"
              />
            </div>
            <div :class="b('description-side')">
              <p
                v-for="description in manager.description"
                :key="description"
                :class="b('description')"
              >
                {{ description }}
              </p>
              <h4>{{ $t('topManagement.education') }}:</h4>
              <p
                v-for="education in manager.education"
                :key="education"
                :class="b('education')"
              >
                {{ education }}
              </p>
            </div>
          </li>
        </ul>
      </div>
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRequestURL, useRuntimeConfig } from 'nuxt/app';
import { UiContainer } from '@/shared/ui/blocks/container';
import { Breadcrumb, UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { routerPath } from '@/router';
import { useStyle } from '@/shared/lib/style';
import LOGO from '@/static/top-management/top-management.webp';
import { topManagers366, topManagersGz } from '@/pages/top-menedzhment/model';
import { seoConfig } from '@/shared/config';

const {
  public: { isDefaultTheme, isGzTheme },
} = useRuntimeConfig();
const pageUrl = useRequestURL();
const breadCrumbs = ref<Breadcrumb[]>([
  {
    name: 'Главная',
    link: routerPath.index(),
  },
  {
    name: 'Топ-менеджмент',
  },
]);

const managersList = computed(() => {
  return isDefaultTheme ? topManagers366 : topManagersGz;
});

useSeoMeta(seoConfig.topManagersPage(pageUrl));

const { b } = useStyle('top-managers');
</script>

<style scoped lang="scss">
$block: 'top-managers';

.#{$block} {
  &__logo {
    width: 100%;
    height: auto;
    margin-bottom: 20px;
  }

  &__title {
    @include fontMedH3Little;
    line-height: 30px;
    margin-bottom: 10px;

    @include tablet {
      @include fontMedH2;
      line-height: 30px;
    }

    @include desktop {
      @include fontMed34;
      line-height: normal;
    }
  }

  &__managers-list {
    list-style-type: none;
    padding: 0;
    margin: 0 0 15px 0;
  }

  &__manager {
    display: flex;
    flex-direction: column;
    gap: 24px;
    border-bottom: 1px solid color(grey-whisper);
    align-items: center;
    margin-bottom: 10px;

    @include small-desktop {
      flex-direction: row;
      align-items: normal;
    }
  }

  &__name {
    @include fontBoldH4;
    line-height: normal;
    margin-bottom: 5px;

    @include desktop {
      @include fontBoldH3;
      line-height: normal;
    }
  }

  &__position {
    @include fontCapture;
    line-height: 19px;
    text-transform: uppercase;
    margin-bottom: 10px;
    white-space: nowrap;

    @include desktop {
      @include fontRegular;
      line-height: 24px;
    }
  }

  &__manager-photo {
    position: relative;
    width: 414px;
    height: 414px;

    @include desktop {
      margin-bottom: 10px;
    }
  }

  &__description-side {
    padding: 10px;
  }

  &__description,
  &__education {
    @include fontRegular;
    line-height: 24px;
    margin: 14px 0;

    &:first-child {
      margin: 0 0 14px 0;
    }

    @include tablet {
      line-height: 22px;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__content {
      padding: 0 16px;
    }

    &__education {
      margin-top: 0;
    }

    &__name {
      @include fontBoldH3Little;
      line-height: normal;
      margin-bottom: 5px;

      @include desktop {
        @include fontH2;
        line-height: 33.6px;
      }
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__content {
      border: 1px solid color(grey-whisper);
      padding: 20px 24px;
      margin-bottom: 15px;
    }

    &__name {
      @include fontBoldH4;
      line-height: normal;
      margin-bottom: 5px;

      @include desktop {
        @include fontBoldH3;
        line-height: normal;
      }
    }
  }
}
</style>
