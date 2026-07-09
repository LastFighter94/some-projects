<template>
  <div :class="b()">
    <div :class="b('head')">
      <h4 :class="b('head-title')">Мои данные</h4>
      <NuxtLink :class="b('link')" to="/">
        <p :class="b('link-text')">Изменить</p>
        <SvgIcon
          width="16px"
          height="16px"
          name="arrowRight"
          :class="b('arrow-right')"
        />
      </NuxtLink>
    </div>
    <div :class="b('body')">
      <div :class="b('row')">
        <p :class="b('title')">ФИО</p>
        <p :class="b('text')">
          {{ user?.firstName }}
          {{ user?.middleName }}
          {{ user?.lastName }}
        </p>
      </div>
      <div :class="b('row')">
        <p :class="b('title')">Номер телефона</p>
        <p :class="b('text')">{{ user?.phone }}</p>
      </div>
      <div :class="b('row')">
        <p :class="b('title')">Электронная почта</p>
        <p :class="b('text')">{{ user?.email }}</p>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { SvgIcon } from '~/shared/ui/svg';
import { useUserStore } from '~/entities/user/store';

const userStore = useUserStore();
const user = computed(() => {
  return userStore.data;
});

const { b } = useStyle('profile-my-details');
</script>

<style scoped lang="scss">
$block: 'profile-my-details';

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
}
</style>
