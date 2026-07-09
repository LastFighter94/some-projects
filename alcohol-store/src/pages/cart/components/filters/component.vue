<template>
  <div :class="b()">
    <Switch
      label="Купить как юр. лицо"
      :toggle="isActiveToggle"
      @change-toggle="isActiveToggle = !isActiveToggle"
    />
    <div :class="b('selectors')">
      <UiCheckbox
        v-model:value="selectAll"
        label="Выбрать все"
        @update:value="emit('selectAll', selectAll)"
      />
      <div :class="b('delete')" @click="isModalOpened = true">
        <SvgIcon width="20" name="delete" :class="b('icon-delete')" />
        <p :class="b('delete-text')">Удалить выбранные</p>
      </div>
    </div>
    <ModalDialog v-model:show="isModalOpened" max-width="460px">
      <template #content>
        <div :class="b('delete-modal')">
          <h1 :class="b('title')">Удаление товара</h1>
          <p :class="b('text')">
            Вы уверены, что хотите удалить выбранные товары из корзины?
          </p>
          <div :class="b('buttons-block')">
            <UiButton
              :class="b('button')"
              name="Удалить"
              :size="BtnSizes.Large"
              @click="onClickDelete"
            />
            <UiButton
              :class="b('button')"
              name="Отмена"
              :color="BtnColors.GhostLavender"
              :size="BtnSizes.Large"
              @click="isModalOpened = false"
            />
          </div>
        </div>
      </template>
    </ModalDialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { UiCheckbox } from '~/shared/ui/checkbox';
import { SvgIcon } from '~/shared/ui/svg';
import { Switch } from '~/shared/ui/ui-form/switch';
import { ModalDialog } from '~/shared/ui/modal/dialog';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes, BtnColors } from '~/shared/ui/ui-button/button/model';
import { useStyle } from '~/shared/lib/style';

const isActiveToggle = ref(false);
const isModalOpened = ref(false);
const selectAll = ref(false);

const emit = defineEmits(['delete', 'selectAll']);

function onClickDelete() {
  emit('delete');
  isModalOpened.value = false;
}

const { b } = useStyle('cart-filters');
</script>

<style scoped lang="scss">
$block: 'cart-filters';

.#{$block} {
  margin-top: 20px;
  @include small-desktop {
    display: flex;
    flex-direction: row-reverse;
    align-items: center;
    justify-content: space-between;
    max-width: 805px;
  }

  &__selectors {
    display: flex;
    align-self: center;
    justify-content: space-between;
    margin-top: 24px;

    @include small-desktop {
      gap: 24px;
      margin-top: 0;
    }
  }

  &__delete {
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 4px;
  }

  &__icon-delete {
    color: color(amethyst-purple);
  }

  &__delete-text {
    color: color(amethyst-purple);
    font-weight: 600;
    font-size: 14px;
    line-height: 130%;
    transition: color 0.3s;
    cursor: pointer;

    @include hover {
      color: color(bluebell);
    }

    @include small-desktop {
      font-size: 16px;
      line-height: 140%;
    }
  }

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
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;
    margin-top: 8px;

    @include small-desktop {
      font-size: 16px;
      margin-top: 12px;
    }
  }

  &__buttons-block {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    margin-top: 16px;

    @include small-desktop {
      margin-top: 20px;
    }
  }

  &__button {
    max-width: 161px !important;

    @include small-desktop {
      max-width: 200px !important;
    }
  }
}
</style>
