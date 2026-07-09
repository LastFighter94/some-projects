<template>
  <div :class="b()">
    <NuxtLink :to="routerName.PROFILE_MAIN_PAGE" :class="b('title')">
      <SvgIcon
        :class="b('arrow-icon')"
        name="arrowLeft"
        width="24"
        height="24"
      />
      Мои адреса
    </NuxtLink>

    <div :class="b('wrapper')">
      <div
        v-for="(item, index) in allAddresses"
        :key="item.cordsAddress || index"
      >
        <MyAddressesCard
          :addresses="item.address"
          :name="item.cordsAddress"
          :index="index"
        />
      </div>
    </div>

    <ButtonAdd
      :class="b('button-add')"
      name="Добавить адрес"
      @click="openMobileSelector"
    />
  </div>

  <MobileSelectDeliveryType
    v-if="isMobileSelect && isLegalEntity"
    @exit="isMobileSelect = false"
    @on-store="openStore"
    @courier-delivery="openCourier"
  />

  <ModalDialog
    v-model:show="isAddModalOpened"
    :view="ModalDialogViews.TERTIARY"
    max-width="1151px"
  >
    <template #content>
      <MyAddressesMapSection
        :is-add-modal-opened="isAddModalOpened"
        :is-store-mode="mode === SelectMobileModeTypes.STORE"
        :is-courier-mode="mode === SelectMobileModeTypes.COURIER_DELIVERY"
        @update:is-add-modal-opened="isAddModalOpened = $event"
      />
    </template>
  </ModalDialog>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { routerName } from '~/router/model.ts';
import { MyAddressesCard } from '~/pages/profile/my-addresses/components/address-card';
import { SvgIcon } from '~/shared/ui/svg';
import { SelectMobileModeTypes } from '~/pages/profile/my-addresses/model';
import { ButtonAdd } from '~/shared/ui/ui-button/button-add';
import { ModalDialog, ModalDialogViews } from '~/shared/ui/modal/dialog';
import { MyAddressesMapSection } from '~/pages/profile/my-addresses/components/add-address-modal';
import { MobileSelectDeliveryType } from '~/pages/profile/my-addresses/components/mobile-select-delivery-type-modal';
import { useStyle } from '~/shared/lib/style';
import { useFavoriteStore } from '~/entities/favorite/store';

const isAddModalOpened = ref(false);
const isMobileSelect = ref(false);
const mode = ref<SelectMobileModeTypes>();
const isLegalEntity = ref(false);
const favoriteStore = useFavoriteStore();

const allAddresses = computed(() => {
  return favoriteStore.savedAddresses;
});

function openMobileSelector() {
  isAddModalOpened.value = true;
  isMobileSelect.value = true;
}

function openStore() {
  mode.value = SelectMobileModeTypes.STORE;
  isMobileSelect.value = false;
  isAddModalOpened.value = true;
}

function openCourier() {
  mode.value = SelectMobileModeTypes.COURIER_DELIVERY;
  isMobileSelect.value = false;
  isAddModalOpened.value = true;
}

const { b } = useStyle('my-addresses');
</script>

<style scoped lang="scss">
$block: 'my-addresses';

.#{$block} {
  max-width: 810px;
  width: 100%;

  &__arrow-icon {
    @include small-desktop {
      display: none;
    }
  }

  &__title {
    display: flex;
    align-items: center;
    gap: 6px;
    color: color(dark-violet);
    font-size: 28px;
    font-weight: 700;
    line-height: 120%;
    text-decoration: none;

    @include small-desktop {
      font-size: 40px;
      line-height: 130%;
    }
  }

  &__wrapper {
    margin-top: 24px;
    display: flex;
    flex-direction: column;
    gap: 10px;

    @include small-desktop {
      margin-top: 32px;
    }
  }

  &__button-add {
    margin-top: 20px;

    @include small-desktop {
      margin-top: 24px;
    }
  }
}
</style>
