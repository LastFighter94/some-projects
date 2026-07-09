<template>
  <div :class="b(true)">
    <UiContainer>
      <div :class="b('items')">
        <div :class="b('location')" @click="isCountryModalOpened = true">
          <HeaderDropdown>
            <template #body>
              <img :src="locationImage" alt="image" />
              <p :class="b('text')">{{ cityStore.activeCityName }}</p>
            </template>

            <div :class="b('dropdown-country')">
              <p :class="b('dropdown-country-title')">
                Ваш город — {{ cityStore.activeCityName }}?
              </p>
              <p :class="b('dropdown-country-description')">
                От выбранного города зависят цены и наличие товаров
              </p>
              <div :class="b('dropdown-country-buttons')">
                <UiButton
                  :class="b('dropdown-country-button')"
                  :size="BtnSizes.VerySlim"
                  name="Да Верно"
                />
                <UiButton
                  :class="b('dropdown-country-button')"
                  :size="BtnSizes.VerySlim"
                  :color="BtnColors.GhostLavender"
                  name="Нет, изменить"
                />
              </div>
            </div>
          </HeaderDropdown>
        </div>

        <nav :class="b('navbar')">
          <HeaderDropdown gap="24px">
            <template #body>
              <div
                v-for="navbarItems in headerNavbarItems"
                :key="navbarItems.id"
                :class="b('item')"
              >
                <div :class="b('label')">
                  <NuxtLink :class="b('link')" :to="{ name: navbarItems.link }">
                    <p :class="b('text')">{{ navbarItems.label }}</p>
                  </NuxtLink>

                  <component
                    :is="SvgIcons.arrowRight"
                    v-if="navbarItems.icon"
                    :class="b('label-arrow')"
                  />
                </div>
                <div v-if="navbarItems.menu" :class="b('dropdown')">
                  <div
                    v-for="(menuItems, index) in navbarItems.menu"
                    :key="index"
                    :class="b('dropdown-text')"
                  >
                    <NuxtLink :class="b('link')" :to="menuItems.link">
                      {{ menuItems.label }}
                    </NuxtLink>

                    <component
                      :is="SvgIcons.arrowRight"
                      v-if="menuItems.list"
                      :class="b('arrow')"
                    />

                    <div v-if="menuItems.list" :class="b('list')">
                      <NuxtLink
                        v-for="list in menuItems.list"
                        :to="list.link"
                        :key="list.label"
                        :class="b('list-items')"
                      >
                        {{ list.label }}
                      </NuxtLink>
                    </div>
                  </div>
                </div>
              </div>
            </template>
          </HeaderDropdown>
        </nav>

        <div :class="b('phone')">
          <HeaderDropdown>
            <template #body>
              <img :src="phoneImage" alt="phone" />
              <p :class="b('text')">+7 812 564-97-79</p>
              <component :is="SvgIcons.arrowRight" :class="b('label-arrow')" />
            </template>

            <div :class="b('dropdown-phone')">
              <p :class="b('dropdown-phone-title')">+7 812 564-97-79</p>
              <p :class="b('dropdown-phone-description')">
                Ежедневно, 09:00–21:00 мск
              </p>
              <UiButton
                :size="BtnSizes.Large"
                name="Заказать звонок"
                @click="isOpenRequestCallModal = true"
              />
            </div>
          </HeaderDropdown>
        </div>
      </div>
      <ModalDialog
        v-model:show="isCountryModalOpened"
        :view="ModalDialogViews.TERTIARY"
        max-width="715px"
      >
        <template #content>
          <SelectCountryModal />
        </template>
      </ModalDialog>
      <ModalDialog
        v-model:show="isOpenRequestCallModal"
        :view="ModalDialogViews.TERTIARY"
        max-width="460px"
      >
        <template #content>
          <RequestCallModal
            @send="
              () => {
                isOpenRequestCallModal = false;
                isSuccessfullyModalOpened = true;
              }
            "
          />
        </template>
      </ModalDialog>

      <ModalDialog
        v-model:show="isSuccessfullyModalOpened"
        :view="ModalDialogViews.SECONDARY"
        max-width="460px"
      >
        <template #content>
          <SuccessfullySentModal @close="isSuccessfullyModalOpened = false" />
        </template>
      </ModalDialog>
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { headerNavbarItems } from '~/features/header/line/model';
import locationImage from '~/assets/icons/location.svg';
import phoneImage from '~/assets/icons/phone.svg';
import { UiContainer } from '~/shared/ui/blocks/container';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes, BtnColors } from '~/shared/ui/ui-button/button/model';
import { HeaderDropdown } from '~/features/header/header-dropdown';
import { SvgIcons } from '~/shared/ui/svg/model';
import { ModalDialog, ModalDialogViews } from '~/shared/ui/modal/dialog';
import { SelectCountryModal } from '~/features/select-country-modal';
import { RequestCallModal } from '~/features/header/request-call-modal';
import { SuccessfullySentModal } from '~/features/header/successfully-sent-modal';
import { useCityStore } from '~/entities/city';

const cityStore = useCityStore();

const isCountryModalOpened = ref(false);
const isOpenRequestCallModal = ref(false);
const isSuccessfullyModalOpened = ref(false);
const { b } = useStyle('header-line');
</script>

<style scoped lang="scss">
$block: 'header-line';

.#{$block} {
  background: color('light-grey');

  &__link {
    text-decoration: none;
    color: color(pr-text);
  }

  &__items {
    display: none;
    justify-content: space-between;
    padding: 6px 0;

    @include small-desktop {
      display: flex;
    }
  }

  &__location,
  &__navbar,
  &__phone {
    display: flex;
    align-items: center;
    cursor: pointer;
  }

  &__location,
  &__phone {
    gap: 4px;
  }

  &__location {
    position: relative;
  }

  &__dropdown-country {
    position: absolute;
    top: 0;
    left: -77px;
    z-index: 10001;
    min-width: 380px;
    padding: 24px;
    border-radius: 24px;
    height: max-content;
    background-color: color(white);
    box-shadow: 0 4px 13px 2px #3e00891c;

    &-title {
      color: color(dark-violet);
      font-size: 24px;
      font-weight: 700;
      line-height: 120%;
    }

    &-description {
      margin-top: 12px;
      color: color(dark-grey);
      font-size: 16px;
      font-weight: 500;
      line-height: 140%;
      letter-spacing: 0.16px;
    }

    &-buttons {
      margin-top: 20px;
      display: flex;
      gap: 12px;
    }

    &-button {
      width: 160px;
      height: 50px;
    }
  }

  &__phone {
    &:hover {
      .#{$block}__label-arrow {
        transform: rotate(-90deg);
      }
    }
  }

  &__navbar {
    gap: 24px;
  }

  &__item {
    position: relative;

    &:hover {
      .#{$block}__dropdown {
        display: flex;
        flex-direction: column;
      }
      .#{$block}__label-arrow {
        transform: rotate(-90deg);
      }
    }
  }

  &__label {
    display: flex;
    align-items: center;
    gap: 4px;

    &-arrow {
      color: color(dark-grey);
      transform: rotate(90deg);
      transition: all 0.2s;
    }
  }

  &__text {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    transition: color 0.2s;

    &:hover {
      color: color(amethyst-purple);
    }
  }

  &__dropdown {
    min-width: 263px;
    display: none;
    position: absolute;
    right: -147px;
    top: 18px;
    z-index: 10000;
    padding: 16px 0;
    border-radius: 16px;
    background-color: color(white);
    box-shadow: 0 4px 13px 2px #3e00891c;
  }

  &__dropdown-text {
    position: relative;
    white-space: nowrap;
    font-size: 16px;
    font-weight: 500;
    padding: 11px 24px;
    transition: background-color 0.2s;

    &:hover {
      background-color: color(lite-violet-low);

      .#{$block}__list {
        display: flex;
        flex-direction: column;
      }
    }
  }

  &__arrow {
    position: absolute;
    right: 15px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 18px;
    color: color(amethyst-purple);
  }

  &__list {
    display: none;
    position: absolute;
    top: -75px;
    left: 100%;
    min-width: 200px;
    background-color: color(white);
    padding: 12px 0;
    border-radius: 12px;
    box-shadow: 0 4px 13px 2px #3e00891c;

    &-items {
      font-size: 16px;
      font-weight: 500;
      padding: 10px 24px;
      white-space: nowrap;
      color: color(text-pr);
      transition: background-color 0.2s;
      text-decoration: none;

      &:hover {
        background-color: color(lite-violet-low);
      }
    }
  }

  &__dropdown-phone {
    min-width: 250px;
    position: absolute;
    top: 0;
    right: 0;
    z-index: 1000;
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
}
</style>
