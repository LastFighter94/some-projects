<template>
  <div :class="b()">
    <div :class="b('top')">
      <p :class="b('title')">Новая организация</p>
      <OrganizationInnField
        :is-all-fields-visible="isAllFieldsVisible"
        @fill-in-manually="isAllFieldsVisible = true"
      />
      <OrganizationFields v-if="isAllFieldsVisible" />
    </div>

    <UiButton
      :class="b('add-button')"
      :size="BtnSizes.VerySlim"
      name="Добавить"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { OrganizationInnField } from '~/pages/profile/my-organizations/components/organization-inn-field/index';
import { OrganizationFields } from '~/pages/profile/my-organizations/components/organization-fields';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import { useStyle } from '~/shared/lib/style';

const isAllFieldsVisible = ref(false);

const { b } = useStyle('add-organization-modal');
</script>

<style scoped lang="scss">
$block: 'add-organization-modal';

.#{$block} {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  &__title {
    color: color(dark-violet);
    font-size: 22px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      font-size: 24px;
    }
  }

  &__add-button {
    height: 46px;

    @include small-desktop {
      margin-top: 20px;
      height: 50px;
    }
  }
}
</style>
