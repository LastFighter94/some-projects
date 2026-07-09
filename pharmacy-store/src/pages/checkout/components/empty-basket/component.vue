<template>
  <div :class="b(true)">
    <div :class="b('content')">
      <UiIcon
        v-if="isDefaultTheme"
        :name="IconName.EMPTY_BASKET_366"
        width="111"
        height="107"
        is-filled
        :class="b('basket-image')"
      />
      <UiIcon
        v-else
        :name="IconName.EMPTY_BASKET_GZ"
        width="111"
        height="107"
        is-filled
        :class="b('basket-image')"
      />

      <div :class="b('description')">
        <p>Ваша корзина пуста.</p>
        <p>Воспользуйтесь поиском или каталогом.</p>
      </div>
      <NuxtLink :to="routerPath.index()" :class="b('action')">
        На главную
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { routerPath } from '@/router';
import { useStyle } from '@/shared/lib/style';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const { b } = useStyle('empty-basket');
</script>

<style scoped lang="scss">
$block: 'empty-basket';

.#{$block} {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 86px);

  &__content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
  }

  &__description {
    text-align: center;
    @include fontRegular;
  }

  &__action {
    padding: 12px 24px;
    background: color(primary);
    width: 100%;
    color: color(white-light);
    display: flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;

    @include hover {
      background: color(primary-hover);
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__action {
      border-radius: 4px;
      max-width: 250px;

      @include tablet {
        max-width: none;
        width: 373px;
      }
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__action {
      border-radius: 100px;
      max-width: 310px;

      @include tablet {
        max-width: none;
        width: 373px;
      }
    }
  }
}
</style>
