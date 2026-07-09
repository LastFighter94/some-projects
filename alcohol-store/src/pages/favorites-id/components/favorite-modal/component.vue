<template>
  <div :class="b()">
    <p :class="b('title')">Выберите список товаров</p>
    <p :class="b('text')">
      От выбранного города зависят цены и наличие товаров
    </p>
    <div :class="b('delete')">
      <SvgIcon name="delete" :class="b('delete-icon')" />
      Удалить из всех списков
    </div>

    <UiSearch
      :class="b('search')"
      :model-value="listName"
      placeholder="Введите название списка"
    />

    <div :class="b('cards-block')">
      <FavoriteModalCardItem
        v-for="item in favoriteModalCards"
        :key="item.id"
        v-bind="item"
      />
    </div>

    <UiButton
      :class="b('save-button')"
      name="Сохранить"
      :size="BtnSizes.VerySlim"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { UiSearch } from '~/shared/ui/ui-input/search';
import { SvgIcon } from '~/shared/ui/svg';
import { FavoriteModalCardItem } from '~/pages/favorites-id/components/modal-card-item';
import { favoriteModalCards } from '~/pages/favorites-id/components/favorite-modal/model';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import { useStyle } from '~/shared/lib/style';

const listName = ref('');

const { b } = useStyle('favorite-modal');
</script>

<style scoped lang="scss">
$block: 'favorite-modal';

.#{$block} {
  width: 100%;

  &__title {
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;

    @include small-desktop {
      font-size: 24px;
      font-weight: 700;
    }
  }

  &__text {
    margin-top: 8px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      margin-top: 12px;
      font-size: 16px;
      letter-spacing: 0.16px;
    }
  }

  &__delete {
    margin-top: 16px;
    display: flex;
    align-items: center;
    gap: 4px;
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
    cursor: pointer;
    transition: color 0.2s;

    @include small-desktop {
      margin-top: 12px;
      font-size: 16px;
      line-height: 140%;
    }

    @include hover {
      color: color(bluebell);
    }
  }

  &__search {
    margin-top: 12px;

    @include small-desktop {
      margin-top: 20px;
    }
  }

  &__cards-block {
    margin-top: 20px;
    display: flex;
    flex-direction: column;
    gap: 5px;

    @include small-desktop {
      margin-top: 12px;
    }
  }

  &__save-button {
    margin-top: 20px;
    width: 100%;
    height: 46px;

    @include small-desktop {
      height: 50px;
    }
  }
}
</style>
