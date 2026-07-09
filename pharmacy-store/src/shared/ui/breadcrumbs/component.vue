<template>
  <div :class="b(true)">
    <UiContainer>
      <div
        :class="b('content')"
        itemtype="http://schema.org/BreadcrumbList"
        itemscope
      >
        <template v-for="(item, index) in list" :key="item.name">
          <div
            itemprop="itemListElement"
            itemscope
            itemtype="https://schema.org/ListItem"
          >
            <NuxtLink
              v-if="item.link"
              :to="item.link"
              :class="b('link')"
              itemprop="item"
            >
              <span itemprop="name">{{ item.name }}</span>
              <meta itemprop="position" :content="String(index + 1)" />
            </NuxtLink>
            <span v-else :class="b('text')">
              <span itemprop="name">{{ item.name }}</span>
              <meta itemprop="position" :content="String(index + 1)" />
            </span>
          </div>

          <div v-if="index < list.length - 1" :class="b('icon')">
            <UiIcon :name="IconName.ARROW_RIGHT_SMALL" width="11" height="24" />
          </div>
        </template>
      </div>
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { Breadcrumb } from './model.ts';
import { useStyle } from '@/shared/lib/style.ts';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { UiContainer } from '@/shared/ui/blocks/container';

const { b } = useStyle('ui-breadcrumbs');

defineProps({
  list: {
    type: Array as PropType<Breadcrumb[]>,
    default: () => [],
  },
});
</script>

<style scoped lang="scss">
$block: 'ui-breadcrumbs';

.#{$block} {
  @include fontCapture;
  padding: 0 16px;

  @include tablet {
    padding: 0;
  }

  &__content {
    display: flex;
    align-items: center;
    flex-flow: row nowrap;
    overflow-x: auto;
    padding-bottom: 10px;

    @include small-tablet {
      padding-bottom: 0;
    }
  }

  &__link {
    white-space: nowrap;
    color: color(primary);
    text-decoration: none;
    transition: color 0.3s ease;

    @include hover {
      color: color(secondary);
    }
  }

  &__text {
    white-space: nowrap;
  }
}

.#{$block}--theme--366 {
  line-height: 14px;
  display: flex;
  align-items: center;
  height: 56px;

  @include small-tablet {
    background-color: color(grey-wild-sand);
  }

  .#{$block} {
    &__text {
      color: color(grey-dim);
    }

    &__icon {
      margin: 0 9px;
      color: color(grey-dark-silver);
    }
  }
}

.#{$block}--theme--gz {
  line-height: 24px;
  margin: 24px 0;

  .#{$block} {
    &__text {
      color: color(grey-nobel);
    }

    &__icon {
      margin: 0 7px;
      color: color(grey-nobel);
    }
  }
}
</style>
