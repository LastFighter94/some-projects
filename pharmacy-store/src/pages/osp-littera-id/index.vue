<template>
  <UiContainer>
    <div :class="b(true)">
      <UiBreadcrumbs :list="getBreadcrumb" />
      <div :class="b('medicines')">
        <p :class="b('title')">Препараты на букву "{{ letter }}"</p>
        <OspLetters v-if="unionLetters" :union-letters="unionLetters" />
        <OspMedicines
          v-if="ospItemsById?.length"
          :letter="letter as string"
          :items="ospItemsById || []"
        />
      </div>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useAsyncData } from 'nuxt/app';
import { UiContainer } from '@/shared/ui/blocks/container';
import { UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { OspLetters } from '@/pages/osp-littera-id/components/letters';
import { useStyle } from '@/shared/lib/style';
import { routerPath } from '@/router';
import { ospApi } from '@/entities/osp';
import { OspMedicines } from '@/pages/osp-littera-id/components/medicines';
import { CACHE_TIME } from '@/shared/config';
import { useCityStore } from '@/entities/city';

// useRouteCache((helper) => {
//   helper.setMaxAge(CACHE_TIME).setCacheable().addTags(['page:osp-littera-id']);
// });

const cityStore = useCityStore();
const route = useRoute();

const letter = computed(() => {
  return route.params.id || '';
});

const { data: unionLetters } = await useAsyncData('unionLetters', () =>
  ospApi.getLetters(),
);

const { data: ospItemsById } = await useAsyncData('unionLetterById', () =>
  ospApi.getLetterById(String(letter.value)),
);

const getBreadcrumb = computed(() => {
  return [
    {
      name: cityStore.mainPageName,
      link: routerPath.index(),
    },
    {
      name: `Препараты на букву ${letter.value}`,
    },
  ];
});

const { b } = useStyle('osp-littera');
</script>

<style scoped lang="scss">
$block: 'osp-littera';

.#{$block} {
  @include tablet {
    margin-bottom: 50px;
  }

  &__title {
    font-size: 22px;
    line-height: 30px;
    font-weight: 500;

    @include tablet {
      font-size: 28px;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__medicines {
      border-top: 1px solid color(grey-concrete);
      border-bottom: 1px solid color(grey-concrete);

      @include tablet {
        margin: 0 -20px;
        padding: 0 20px;
      }

      @include small-desktop {
        margin: 0;
        padding: 0;
        border: 1px solid color(grey-concrete);
      }
    }

    &__title {
      padding: 15px 10px;

      @include tablet {
        padding: 20px 0;
      }

      @include small-desktop {
        padding: 20px;
      }

      @include desktop {
        font-size: 34px;
      }
    }
  }

  :deep(.ui-breadcrumbs) {
    @include tablet {
      margin-left: -20px;
    }

    @include small-desktop {
      margin-left: 0 -27.5px;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__medicines {
      padding: 0 16px;

      @include tablet {
        padding: 0;
      }
    }

    &__title {
      padding: 15px 15px 30px 15px;

      @include tablet {
        font-size: 28px;
      }

      @include desktop {
        padding: 0;
        margin-bottom: 20px;
        font-size: 36px;
        line-height: normal;
      }
    }
  }

  :deep(.ui-breadcrumbs) {
    @include tablet {
      margin: 0 -20px;
    }

    @include small-desktop {
      margin: 0 -40px;
    }
  }
}
</style>
