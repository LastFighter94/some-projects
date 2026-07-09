<template>
  <UiContainer>
    <div :class="b()">
      <div :class="b('block')">
        <img :src="logo" alt="logo image" :class="b('logo')" />
        <div :class="b('location')">
          <SvgIcon name="location" :class="b('icon')" />
          <p :class="b('text')">Москва</p>
        </div>
      </div>
      <div :class="b('block')">
        <div :class="b('phone')">
          <HeaderDropdown>
            <template #body>
              <SvgIcon name="phone" :class="b('icon')" />
              <p :class="b('text')">+7 812 564-97-79</p>
              <SvgIcon name="arrowLeft" :class="b('arrow')" />
            </template>

            <div :class="b('dropdown-phone')">
              <p :class="b('dropdown-phone-title')">+7 812 564-97-79</p>
              <p :class="b('dropdown-phone-description')">
                Ежедневно, 09:00–21:00 мск
              </p>
              <UiButton :size="BtnSizes.Large" name="Заказать звонок" />
            </div>
          </HeaderDropdown>
        </div>
      </div>
      <component
        :is="isBurgerOpened ? SvgIcons.exit : SvgIcons.burger"
        :class="b('mobile-burger')"
        @click="handleBurgerOpen"
      />
    </div>
  </UiContainer>
  <HeaderCatalogMobile v-if="isBurgerOpened" />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import logo from '@/assets/images/logo.png';
import { UiContainer } from '~/shared/ui/blocks/container';
import { SvgIcon } from '~/shared/ui/svg';
import { HeaderDropdown } from '~/features/header/header-dropdown';
import { HeaderCatalogMobile } from '~/features/header/catalog-mobile';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import { SvgIcons } from '~/shared/ui/svg/model';
import { useStyle } from '~/shared/lib/style';

const isBurgerOpened = ref(false);

function handleBurgerOpen() {
  isBurgerOpened.value = !isBurgerOpened.value;
}

const { b } = useStyle('header-checkout');
</script>

<style scoped lang="scss">
$block: 'header-checkout';

.#{$block} {
  display: flex;
  justify-content: space-between;
  align-items: center;

  &__block {
    display: flex;
    align-items: center;
  }

  &__location {
    display: none;
    align-items: center;
    gap: 4px;
    margin-left: 32px;

    @include tablet {
      display: flex;
    }
  }

  &__text {
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
    color: color(dark-grey);
  }

  &__icon {
    color: color(dark-grey);
  }

  &__arrow {
    color: color(dark-grey);
    transform: rotate(-90deg);
    transition: 0.3s;
  }

  &__phone {
    display: none;
    cursor: pointer;

    @include tablet {
      display: block;
    }
    &:hover {
      .#{$block}__arrow {
        transform: rotate(90deg);
      }
    }
  }

  &__dropdown-phone {
    min-width: 250px;
    position: absolute;
    top: -1px;
    right: 0;
    z-index: 1;
    display: flex;
    flex-direction: column;
    padding: 20px 25px;
    background-color: color(white);
    border-radius: 16px;
    box-shadow: 0 4px 13px 2px #3e00891c;
    cursor: default;

    &-title {
      font-size: 20px;
      font-weight: 600;
      color: color(amethyst-purple);
    }

    &-description {
      font-size: 14px;
      font-weight: 400;
      margin: 15px 0;
      color: color(dark-grey);
    }
  }

  &__mobile-burger {
    @include tablet {
      display: none;
    }
  }
}
</style>
