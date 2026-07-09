<template>
  <div v-if="data && data.name" :class="b(true)">
    <h2 v-if="!emptyItems" :class="b('title', { offset: !withSubtitles })">
      <NuxtLink
        :class="b('title')"
        :to="data.link"
        @click="emit('closeCatalog')"
      >
        {{ data.name }}
      </NuxtLink>
    </h2>

    <div :class="b('block')">
      <template v-if="withSubtitles">
        <div v-for="(item, index) in data.items" :key="index" :class="b('col')">
          <NuxtLink
            :to="item.link"
            :class="b('col-title')"
            @click="emit('closeCatalog')"
          >
            {{ item.name }}
          </NuxtLink>

          <NuxtLink
            v-for="(link, key) in item.items"
            :key="key"
            :to="link.link"
            :class="b('row')"
            @click="emit('closeCatalog')"
          >
            {{ link.name }}
          </NuxtLink>
        </div>
      </template>
      <template v-else>
        <div v-if="renderOnFirstColumn" :class="b('col-2')">
          <NuxtLink
            v-for="(item, index) in data.items"
            :key="index"
            :to="item.link"
            :class="b('row')"
            @click="emit('closeCatalog')"
          >
            {{ item.name }}
          </NuxtLink>
        </div>
        <template v-else>
          <div
            v-for="(item, index) in data.items"
            :key="index"
            :class="b('col-2')"
          >
            <NuxtLink
              :to="item.link"
              :class="b('row')"
              @click="emit('closeCatalog')"
            >
              {{ item.name }}
            </NuxtLink>
          </div>
        </template>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { MenuItem } from '@/features/header/catalog/model';

const emit = defineEmits(['closeCatalog']);

const props = defineProps({
  data: {
    type: Object as PropType<MenuItem>,
    default: () => {},
  },
});

const { b } = useStyle('header-catalog-content');

const emptyItems = computed(() => {
  return !props.data?.items?.length;
});

// режим отображения элементов меню с подменю и жирными заголовками
const withSubtitles = computed(() => {
  if (!props.data?.items) {
    return false;
  }

  const firstItem = props.data?.items[0];

  return Boolean(firstItem ? firstItem.items : false);
});

// нарисовать все элементы меню в 1ю колонку
const renderOnFirstColumn = computed(() => {
  if (!props.data?.items) {
    return false;
  }

  return !withSubtitles.value && props.data?.items.length <= 10;
});
</script>

<style scoped lang="scss">
$block: 'header-catalog-content';

.#{$block} {
  display: none;

  @include small-desktop {
    display: block;
    background-color: color(white-light);
    width: calc(100% - 300px);
    padding: 16px 24px 16px 74px;
  }

  &__title {
    color: color(mine-shaft);
    font-size: 28px;
    font-weight: 600;
    line-height: 36px;
    text-decoration: none;

    &--offset {
      margin-bottom: 14px;
    }

    @include hover {
      color: color(primary);
    }
  }

  &__col {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 24px;
  }

  &__col-2 {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 10px;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__block {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      column-gap: 24px;
    }

    &__col-title {
      color: color(mine-shaft);
      font-size: 16px;
      font-weight: 700;
      line-height: 20px;
      cursor: pointer;
      text-decoration: none;

      @include hover {
        color: color(primary);
      }
    }

    &__row {
      color: color(mine-shaft);
      font-size: 14px;
      font-weight: 400;
      line-height: 20px;
      cursor: pointer;
      text-decoration: none;

      @include hover {
        color: color(primary);
      }
    }
  }
}

.#{$block}--theme--366 {
  width: calc(100% - 300px);
  height: calc(100dvh - 155px);
  overflow-y: scroll;

  @include scrollbar;

  .#{$block} {
    &__block {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      column-gap: 24px;
    }

    &__col-title {
      color: color(mine-shaft);
      font-size: 16px;
      font-weight: 700;
      line-height: 20px;
      cursor: pointer;
    }

    &__col {
      gap: 16px;
    }

    &__row {
      color: color(mine-shaft);
      font-size: 16px;
      font-weight: 400;
      line-height: 24px;
      cursor: pointer;
      text-decoration: none;

      @include hover {
        color: color(primary);
      }
    }
  }
}
</style>
