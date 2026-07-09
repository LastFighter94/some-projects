<template>
  <div :class="b('')">
    <span :class="b('heading-text')">Выбрать организацию</span>

    <SvgIcon
      :name="'remove'"
      :class="b('remove-icon')"
      @click="emit('changeVisibility')"
    />

    <span :class="b('description')">
      Выберите организацию, которая будет оплачивать заказ
    </span>

    <div :class="b('orgs-wrapper')">
      <ButtonAdd name="Добавить организацию" mobile-name="Добавить адрес" />

      <div v-for="i in 4" :key="i" :class="b('org')">
        <div :class="b('radio')">
          <FormRadio v-model:value="value" :model-value="i" />
        </div>

        <OrderRegisterLegalEntityOrnData :no-border="true" />
      </div>

      <div :class="b('choice-btn-mobile')">
        <UiButton
          :name="'Выбрать'"
          :size="BtnSizes.Expends"
          :color="BtnColors.AmethystPurple"
        />
      </div>
    </div>

    <div :class="b('choice-btn-desktop')">
      <UiButton
        :name="'Выбрать'"
        :size="BtnSizes.Expends"
        :color="BtnColors.AmethystPurple"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { OrderRegisterLegalEntityOrnData } from '~/pages/order-registration/legal-entity-org-data';
import { ButtonAdd } from '~/shared/ui/ui-button/button-add';
import { BtnColors, BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import { UiButton } from '~/shared/ui/ui-button/button';
import { FormRadio } from '~/shared/ui/ui-form/radio';
import { SvgIcon } from '~/shared/ui/svg';

const { b } = useStyle('order-register-org-choice-modal');

const emit = defineEmits<{
  (e: 'changeVisibility'): void;
}>();

const value = ref<number>();
</script>

<style lang="scss">
$block: 'order-register-org-choice-modal';

.#{$block} {
  font-family: Manrope, serif;

  &__heading-text {
    font-size: 24px;
    font-style: normal;
    font-weight: 700;
    line-height: 120%; /* 28.8px */
    margin-top: 16px;
    display: block;

    @include tablet {
      margin-top: 0;
    }
  }

  &__orgs-wrapper {
    height: 600px;
    overflow: auto;
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 16px;

    @include tablet {
      margin-top: 0;
    }
  }

  &__org {
    background-color: color('light-grey');
    padding: 0 20px;
    border-radius: 16px;
    width: 100%;
    display: flex;
    align-items: start;
  }

  &__radio {
    margin-top: 16px;
  }

  &__choice-btn-desktop {
    padding-top: 20px;
    display: none;

    @include desktop {
      display: block;
    }
  }

  &__choice-btn-mobile {
    padding: 20px 10px 40px 10px;
    position: fixed;
    bottom: 0;
    width: 100%;
    left: 0;
    background: color('white');
    display: block;

    @include desktop {
      display: none;
    }
  }

  &__description {
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 22.4px */
    letter-spacing: 0.16px;
    color: color('dark-grey');
    margin-top: 12px;
    margin-bottom: 20px;
    display: none;

    @include tablet {
      display: block;
    }
  }

  &__remove-icon {
    position: absolute;
    top: 21px;
    right: 16px;
    display: block;

    @include tablet {
      display: none;
    }
  }
}
</style>
