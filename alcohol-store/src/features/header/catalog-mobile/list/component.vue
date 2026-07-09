<template>
  <div :class="b()">
    <div :class="b('list-wrapper')">
      <NuxtLink
        v-for="data in visibleCatalogData"
        :key="data.text"
        :class="b('link')"
        :to="data.link"
      >
        <div :class="b('list')">
          <div :class="b('icon-container')">
            <component :is="data.icon" :class="b('icon')" />
          </div>
          {{ data.text }}
        </div>
      </NuxtLink>
    </div>

    <button :class="b('button')" type="button" @click="loadMore">
      Смотреть еще
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { catalogMobileData } from '~/features/header/catalog-mobile/list/model';

const { b } = useStyle('catalog-navigation');

const initialVisibleCount = 5;
const showAll = ref(false);

const visibleCatalogData = computed(() => {
  return showAll.value
    ? catalogMobileData
    : catalogMobileData.slice(0, initialVisibleCount);
});

const loadMore = () => {
  showAll.value = true;
};
</script>

<style scoped lang="scss">
$block: 'catalog-navigation';

.#{$block} {
  background-color: color(light-grey);
  border-radius: 12px;
  margin-top: 10px;
  padding: 0 14px 16px 14px;

  @include small-desktop {
    display: none;
  }

  &__list-wrapper {
    display: flex;
    flex-direction: column;
    max-height: 236px;
    overflow-x: auto;
  }

  &__list {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 0;
  }

  &__icon-container {
    width: 16px;
    height: 16px;
    display: flex;
    justify-content: center;
    color: color(grey-tab);
  }

  &__icon {
    width: 100%;
    height: 100%;
  }

  &__link {
    text-decoration: none;
    color: color(text-pr);
    font-weight: 500;
    font-size: 16px;
    line-height: 140%;
    border-bottom: 1px solid color(low-grey);

    &:last-child {
      border-bottom: none;
    }
  }

  &__button {
    margin-top: 16px;
    color: color(amethyst-purple);
    border: none;
    background-color: unset;
    font-weight: 600;
    font-size: 14px;
    line-height: 130%;
    cursor: pointer;
  }
}
</style>
