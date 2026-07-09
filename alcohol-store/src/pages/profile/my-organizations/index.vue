<template>
  <div :class="b()">
    <NuxtLink :to="routerName.PROFILE_MAIN_PAGE" :class="b('head')">
      <SvgIcon
        :class="b('arrow-icon')"
        name="arrowLeft"
        width="24"
        height="24"
      />
      Мои организации
    </NuxtLink>

    <div :class="b('wrapper')">
      <MyOrganizationsCard
        v-for="item in myOrganizationsInfo"
        :key="item.id"
        :title="item.title"
        :ogrn="item.ogrn"
        :address="item.address"
        :inn="item.inn"
        :full-name="item.fullName"
        :kpp="item.kpp"
      />
    </div>
    <ButtonAdd
      :class="b('add-organization')"
      name="Добавить организацию"
      @click="isAddModalOpened = true"
    />
  </div>
  <ModalDialog
    v-model:show="isAddModalOpened"
    :view="ModalDialogViews.TERTIARY"
    max-width="460px"
    max-height="100"
  >
    <template #content>
      <AddOrganizationModal />
    </template>
  </ModalDialog>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { routerName } from '~/router/model.ts';
import { SvgIcon } from '~/shared/ui/svg';
import { MyOrganizationsCard } from '~/pages/profile/my-organizations/components/card';
import { myOrganizationsInfo } from '~/pages/profile/my-organizations/model';
import { ButtonAdd } from '~/shared/ui/ui-button/button-add';
import { ModalDialog, ModalDialogViews } from '~/shared/ui/modal/dialog';
import { AddOrganizationModal } from '~/pages/profile/my-organizations/components/modals/add-organization-modal';
import { useStyle } from '~/shared/lib/style';

const isAddModalOpened = ref(false);

const { b } = useStyle('my-organizations');
</script>

<style scoped lang="scss">
$block: 'my-organizations';

.#{$block} {
  &__arrow-icon {
    @include small-desktop {
      display: none;
    }
  }

  &__head {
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
      gap: 16px;
    }
  }

  &__add-organization {
    margin-top: 20px;

    @include small-desktop {
      margin-top: 24px;
    }
  }
}
</style>
