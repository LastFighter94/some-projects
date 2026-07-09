<template>
  <div :class="b(true)">
    <div
      v-for="(item, index) in partnersList"
      :key="index"
      :class="b('list-item')"
    >
      <NuxtLink :class="b('link')" :to="item.link">
        <UiIcon
          v-if="item.icon"
          :name="item.icon"
          is-filled
          width="70"
          height="70"
        />
        <p>{{ item.text }}</p>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { PartnersMenuItem } from '@/features/partners/partners-menu/model';
import { useStyle } from '@/shared/lib/style';
import { routerPath } from '@/router';

const partnersList = ref<PartnersMenuItem[]>([
  {
    id: '1',
    text: 'Акции',
    icon: IconName.GIFT,
    link: routerPath.promos(),
  },
  {
    id: '2',
    text: 'Выгода',
    icon: IconName.LIKE_BORDERED,
    link: routerPath.benefits(),
  },
  {
    id: '3',
    text: 'Вопросы-ответы',
    icon: IconName.COMMUNICATE_BORDERED,
    link: routerPath.faqCertificates(),
  },
  {
    id: '4',
    text: 'Правила программы',
    icon: IconName.CHECKED_BORDERED,
    link: routerPath.club6(),
  },
  {
    id: '5',
    text: 'Партнеры',
    icon: IconName.HANDS_BORDERED,
    link: routerPath.partners(),
  },
]);

const { b } = useStyle('partners-menu');
</script>

<style scoped lang="scss">
$block: 'partners-menu';

.#{$block} {
  height: max-content;

  @include desktop {
    max-width: 335px;
    border-right: 1px solid color(grey-whisper);
  }

  &__list-item {
    @include fontBoldRegular;
    padding: 5px 20px;
    border-bottom: 1px solid color(grey-whisper);
    width: 100%;

    @include desktop {
      width: 335px;
    }

    @include hover {
      border: 1px solid color(primary);
      color: color(secondary);
    }
  }

  &__link {
    display: flex;
    align-items: center;
    gap: 20px;
    text-decoration: none;
    color: color(mine-shaft);
  }
}
</style>
