<template>
  <div :class="b(true)">
    <div>
      <ul :class="b('list')">
        <li v-for="(item, index) in list" :key="index" :class="b('list-item')">
          <NuxtLink :to="item.link" :class="b('link')">
            {{ item.text }}
          </NuxtLink>
        </li>
      </ul>
    </div>

    <p :class="b('title')">Правила программы</p>

    <div>
      <Club6Blocks />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Club6Blocks } from '@/pages/club-6/components/blocks';
import { routerPath } from '@/router';
import { useStyle } from '@/shared/lib/style';

const list = ref([
  {
    text: 'Акции',
    link: routerPath.promos(),
  },
  {
    text: 'Выгода',
    link: routerPath.benefits(),
  },
  {
    text: 'Вопросы-ответы',
    link: routerPath.faqCertificates(),
  },
  {
    text: 'Правила программы',
    link: routerPath.club6(),
  },
  {
    text: 'Партнеры',
    link: routerPath.partners(),
  },
]);

const { b } = useStyle('program-rules');
</script>

<style scoped lang="scss">
$block: 'program-rules';

.#{$block} {
  padding: 0 16px;

  @include tablet {
    margin-bottom: 50px;
    padding: 0;
  }
  &__list {
    padding-left: 16px;
    margin-bottom: 10px;
  }

  &__list-item {
    &::marker {
      color: color(primary);
    }
  }

  &__link {
    text-decoration: none;
    color: color(primary);

    @include hover {
      color: color(secondary);
    }
  }

  &__title {
    @include fontMedH3Little;
    margin-bottom: 20px;

    @include tablet {
      @include fontMedH2;
    }

    @include desktop {
      @include fontMed34;
    }
  }
}
</style>
