<template>
  <div v-if="data && data.length" :class="b(true)">
    <div v-if="!isGzTheme" :class="b('title')" @click="emit('back')">
      <UiIcon
        :name="IconName.ARROW_RIGHT_SMALL"
        :class="b('back-icon')"
        width="20"
        height="20"
      />
      <p>{{ title }}</p>
    </div>
    <div v-for="(item, index) in data" :key="index" :class="b('detail-col')">
      <NuxtLink
        v-if="item.name && isGzTheme && withSubtitles"
        :class="b('detail-title')"
        :to="item.link"
        @click="emit('closeCatalog')"
      >
        {{ item.name }}
      </NuxtLink>

      <template v-if="withSubtitles">
        <div
          v-for="subItem in item.items"
          :key="subItem.name"
          :class="b('detail-row')"
        >
          <NuxtLink
            :to="subItem.link"
            :class="b('detail-text')"
            @click="emit('closeCatalog')"
          >
            {{ subItem.name }}
          </NuxtLink>

          <UiIcon :name="IconName.ARROW_RIGHT_SMALL" width="24" height="24" />
        </div>
      </template>
      <template v-else>
        <div :class="b('detail-row')">
          <NuxtLink
            :to="item.link"
            :class="b('detail-text')"
            @click="emit('closeCatalog')"
          >
            {{ item.name }}
          </NuxtLink>

          <UiIcon
            v-if="isGzTheme"
            :name="IconName.ARROW_RIGHT_SMALL"
            width="24"
            height="24"
          />
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { MenuItem } from '@/features/header/catalog/model';

const emit = defineEmits(['closeCatalog', 'back']);

const {
  public: { isGzTheme },
} = useRuntimeConfig();

const props = defineProps({
  data: {
    type: Array as PropType<MenuItem[]>,
    default: () => {},
  },
  title: {
    type: String,
    default: '',
  },
});

const { b } = useStyle('header-catalog-detail');

// режим отображения элементов меню с подменю и жирными заголовками
const withSubtitles = computed(() => {
  const firstSection = props.data[0];
  return Boolean(firstSection ? firstSection.items : false);
});
</script>

<style scoped lang="scss">
$block: 'header-catalog-detail';

.#{$block} {
  &__detail-text {
    color: color(mine-shaft);
    text-decoration: none;
  }

  &__detail-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 7px 16px;
    cursor: pointer;
  }

  &__detail-title {
    display: block;
    color: inherit;
    text-decoration: none;
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__title {
      display: flex;
      align-items: center;
      text-transform: uppercase;
      font-size: 18px;
      font-weight: 700;
      line-height: 19px;
      padding: 15px 16px 10px 16px;
    }

    &__detail-text {
      @include fontCapture(19px);
    }

    &__back-icon {
      color: color(grey-nobel);
      transform: rotate(180deg);
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__detail-title {
      border-bottom: 1px solid color(grey-whisper);
      padding: 16px;
      font-size: 20px;
      line-height: 28px;
      font-weight: 500;
    }

    &__detail-text {
      @include fontRegular;
    }

    &__detail-row {
      border-bottom: 1px solid color(grey-whisper);
    }
  }
}
</style>
