<template>
  <div :class="b(true)">
    <div
      v-for="item in data"
      :key="item.id"
      :class="[b('row'), { active: item.id === 1 && isQuestionAnswerPage }]"
    >
      <NuxtLink v-if="item.isInternalLink" :class="b('link')" :to="item.link">
        {{ item.text }}
      </NuxtLink>
      <a v-else :class="b('link')" :href="item.link">{{ item.text }}</a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { StaticPageSidebarItem } from '@/features/static-pages/sidebar/model';

defineProps({
  data: {
    type: Array as PropType<StaticPageSidebarItem[]>,
    default: () => [],
  },
  isQuestionAnswerPage: {
    type: Boolean,
    default: false,
  },
});

const { b } = useStyle('sidebar');
</script>

<style scoped lang="scss">
$block: 'sidebar';

.#{$block} {
  &__row {
    @include fontBold18;
    white-space: nowrap;
    height: max-content;

    @include hover {
      background: color(soft-gray);
    }

    &:hover .sidebar__link {
      color: color(secondary);
    }

    @include desktop {
      padding: 42px 10px 38px 113px;
    }

    &.active {
      background: color(white-light);

      .sidebar__link {
        color: #e527a6;
      }
    }
  }

  &__link {
    text-decoration: none;
  }
}

.#{$block}--theme--366 {
  display: none;

  @include tablet {
    display: flex;
    flex-direction: column;
    background: color(grey-concrete);
    max-width: 422px;
    width: 100%;
  }

  .#{$block} {
    &__link {
      color: #06519f;
    }

    &__row {
      padding: 42px 10px 38px 87px;
      border-bottom: 1px solid color(grey-whisper);
    }
  }
}

.#{$block}--theme--gz {
  padding: 0 15px;
  @include tablet {
    display: flex;
    flex-direction: column;
    max-width: 315px;
    width: 100%;
    padding: 0;
  }
  .#{$block} {
    &__link {
      @include fontBold17;
      color: #000;
    }

    &__row {
      text-align: center;
      border: 1px solid color(grey-whisper);
      padding: 25px 60px 25px 60px;
      height: 76px;

      @include hover {
        border: 1px solid color(primary);
      }
    }
  }
}
</style>
