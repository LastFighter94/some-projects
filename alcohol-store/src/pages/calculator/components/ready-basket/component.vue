<template>
  <div :class="b()">
    <div :class="b('action')">
      <UiCheckbox v-model:value="selectAll" label="Выбрать все" />

      <div :class="b('delete')" @click="isModalOpened = true">
        <SvgIcon width="20" name="delete" :class="b('icon-delete')" />
        <p :class="b('delete-text')">Удалить выбранные</p>
      </div>
    </div>

    <div
      :class="b('products-block', { 'without-max-height': withoutMaxHeight })"
    >
      <CalculatorProductsBlock />
    </div>

    <UiButton
      v-if="seeAllButton"
      :class="b('button')"
      name="Смотреть всю корзину"
      :size="BtnSizes.VerySlim"
      :color="BtnColors.GhostLavender"
      @click="seeAllCart = true"
    />

    <transition name="fade">
      <div v-if="seeAllCart" :class="b('panel')">
        <CalculatorMobilePanel @exit="seeAllCart = false" />
      </div>
    </transition>

    <ModalDialog
      v-model:show="isModalOpened"
      :view="ModalDialogViews.SECONDARY"
      max-width="460px"
    >
      <template #content>
        <DeleteModal
          title="Удаление категории"
          @delete="isModalOpened = false"
          @cancel="isModalOpened = false"
        >
          <template #content>
            <p :class="b('modal-text')">
              Вы уверены, что хотите удалить эту категорию из калькулятора?
              После удаления сделаем пересчет и покажем новые результаты.
            </p>
          </template>
        </DeleteModal>
      </template>
    </ModalDialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { CalculatorProductsBlock } from '~/pages/calculator/components/products-block';
import { SvgIcon } from '~/shared/ui/svg';
import { UiCheckbox } from '~/shared/ui/checkbox';
import { ModalDialog, ModalDialogViews } from '~/shared/ui/modal/dialog';
import { DeleteModal } from '~/features/delete-modal';
import { CalculatorMobilePanel } from '~/pages/calculator/components/panel';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes, BtnColors } from '~/shared/ui/ui-button/button/model';
import { useStyle } from '~/shared/lib/style';

withDefaults(
  defineProps<{
    seeAllButton?: boolean;
    withoutMaxHeight?: boolean;
  }>(),
  {
    seeAllButton: true,
    withoutMaxHeight: false,
  },
);

const selectAll = ref(false);
const isModalOpened = ref(false);
const seeAllCart = ref(false);

const { b } = useStyle('calculator-ready-basket');
</script>

<style scoped lang="scss">
$block: 'calculator-ready-basket';

.#{$block} {
  width: 100%;
  background-color: color(light-grey);

  @include small-desktop {
    max-width: 805px;
  }

  &__action {
    display: flex;
    align-self: center;
    justify-content: space-between;
    margin-top: 20px;
    background-color: color(white);
    padding: 12px 16px;
    border-radius: 16px;

    @include small-desktop {
      padding: 10px 24px;
      margin-top: 28px;
    }
  }

  &__products-block {
    max-height: 490px;
    overflow-y: scroll;
    border-radius: 16px;
    position: relative;
    background-color: color(white);

    -webkit-mask-image: linear-gradient(
      to bottom,
      rgba(0, 0, 0, 1) 80%,
      rgba(0, 0, 0, 0)
    );
    -webkit-mask-repeat: no-repeat;
    -webkit-mask-size: 100% 100%;
    mask-image: linear-gradient(
      to bottom,
      rgba(0, 0, 0, 1) 80%,
      rgba(0, 0, 0, 0)
    );

    @include small-desktop {
      max-height: 600px;
    }

    &--without-max-height {
      max-height: unset;
    }
  }

  &__panel {
    position: fixed;
    inset: 0;
    z-index: 10000;
    background-color: color(light-grey);
    overflow-y: auto;

    @include small-desktop {
      display: none;
    }
  }

  &__button {
    margin-top: 12px;
    width: 100%;
    height: 46px;
    @include small-desktop {
      display: none;
    }
  }

  &__delete {
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 4px;
    color: color(amethyst-purple);
    font-weight: 600;
    font-size: 14px;
    line-height: 130%;
    transition: color 0.3s;

    @include hover {
      color: color(bluebell);
    }

    @include small-desktop {
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__modal-text {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      font-size: 16px;
      letter-spacing: 0.16px;
    }
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
