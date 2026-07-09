<template>
  <div :class="b()">
    <div :class="b('head')">
      <h4 :class="b('head-title')">Мои адреса</h4>
      <NuxtLink :class="b('link')" :to="currentPages[routerName.MY_ADDRESSES]">
        <p :class="b('link-text')">Все адреса</p>
        <SvgIcon
          width="16px"
          height="16px"
          name="arrowRight"
          :class="b('arrow-right')"
        />
      </NuxtLink>
    </div>
    <div :class="b('body')">
      <template v-if="myAddresses.length">
        <div
          v-for="(address, index) in myAddresses"
          :key="address.address"
          :class="[
            b('row'),
            { [b('row--underline')]: index < myAddresses.length - 1 },
          ]"
        >
          <p :class="b('title')">{{ address.cordsAddress }}</p>
          <p :class="b('text')">{{ address.address }}</p>
        </div>
      </template>
      <p v-else :class="b('no-address')">
        Добавьте адрес или магазин, чтобы мы знали, куда привозить покупки
      </p>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { SvgIcon } from '~/shared/ui/svg';
import { useFavoriteStore } from '~/entities/favorite/store';
import { routerName, currentPages } from '~/router';

const favoriteStore = useFavoriteStore();

const myAddresses = computed(() => {
  return favoriteStore.savedAddresses;
});

const { b } = useStyle('profile-my-address');
</script>

<style scoped lang="scss">
$block: 'profile-my-address';

.#{$block} {
  padding: 24px;
  border-radius: 16px;
  background: color(light-grey);
  display: none;

  @include small-desktop {
    display: block;
  }

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__head-title {
    color: color(text-pr);
    font-size: 20px;
    font-weight: 600;
    line-height: 130%;
  }

  &__link {
    display: flex;
    align-items: center;
    gap: 4px;
    text-decoration: none;
  }

  &__link-text {
    color: color(amethyst-purple);
    font-weight: 600;
    line-height: 140%;
  }
  //
  &__body {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 20px;
  }

  &__row {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__row--underline {
    border-bottom: 1px solid color(low-grey);
    padding-bottom: 12px;
  }

  &__title {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
  }

  &__text {
    color: color(text-pr);
    font-weight: 500;
    line-height: 140%;
    letter-spacing: 0.16px;
  }

  &__no-address {
    color: color(dark-grey);
    font-weight: 500;
    line-height: 140%;
    letter-spacing: 0.16px;
  }
}
</style>
