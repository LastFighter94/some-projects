<template>
  <div
    :class="b()">
    <blockCoverLoader :visible="isLoading" />

    <div :class="b('action-block')">
      <div :class="b('info-block')">
        <div v-if="!withoutBackButton" :class="b('back')" @click="cancelEmit">
          <uiIcon name="chevron-left" />

          {{ $t('ui.table.back') }}
        </div>

        <modalDropdown
          v-if="name"
          :class="b('name')"
          placement="bottom-start"
          :triggers="['hover']"
          :delay="600"
          :offset-main="2"
          :offset-cross="0"
          width="100%"
          component="menu"
        >
          <div :class="b('name')">
            {{ name }}
          </div>

          <template #popper>
            <div :class="b('full-name')">
              {{ name }}
            </div>
          </template>
        </modalDropdown>
      </div>

      <div :class="b('actions')">
        <slot name="actions" />
      </div>

      <div
        v-if="!withoutButtons"
        :class="b('action-buttons')"
      >
        <formButton
          :view="FormButtonViews.secondary"
          data-selenium-id="cancel-button"
          @click="cancelEmit"
        >
          {{ $t('ui.table.cancel') }}
        </formButton>

        <formButton
          :disabled="isDisabledSaveButton"
          :can-click-on-disabled="true"
          data-selenium-id="save-button"
          @click="saveEmit"
        >
          {{ isCreatePage ? $t('ui.table.add') : $t('ui.table.save') }}
        </formButton>
      </div>
    </div>

    <div
      :class="b('content', {
        'without-background': withoutBackground,
      })">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/utils/style.ts';
import { formButton } from '@/components/form/button';
import { FormButtonViews } from '@/components/form/button/model.ts';
import { CatalogTemplatePageItemEvents } from '@/components/templates/template-page-item/model';
import { blockCoverLoader } from '@/components/blocks/cover-loader';
import { modalDropdown } from '@/components/modal/dropdown';
import { uiIcon } from '@/components/ui/icon';

const emit = defineEmits(Object.values(CatalogTemplatePageItemEvents));

defineProps({
  /**
   * Заблокировать
   */
  isDisabledSaveButton: {
    type: Boolean,
    default: false,
  },
  /**
   * Идет загрузка
   */
  isLoading: {
    type: Boolean,
    default: false,
  },
  /**
   * Наименование страницы
   */
  name: {
    type: String,
    default: '',
  },
  /**
   * Отключить кнопки
   */
  withoutButtons: {
    type: Boolean,
    default: false,
  },
  /**
   * Отключить тень и цвет
   */
  withoutBackground: {
    type: Boolean,
    default: false,
  },
  /**
   * Это страница создания
   */
  isCreatePage: {
    type: Boolean,
    default: false,
  },

  withoutBackButton: {
    type: Boolean,
    default: false,
  },
});

const { b } = useStyle('template-item-page');

function saveEmit() {
  emit(CatalogTemplatePageItemEvents.save);
}

function cancelEmit() {
  emit(CatalogTemplatePageItemEvents.cancel);
}
</script>

<style scoped lang="scss">
.template-item-page {
  display: block;

  &__action-block {
    align-items: center;
    display: flex;
    flex-direction: row;
  }

  &__info-block {
    flex: 1 1 20px;

    overflow: hidden;
    padding-right: 20px;
  }

  &__content {
    margin-top: 20px;
    padding: 24px;
    border-radius: 12px;
    background: color('white');
    box-shadow: 0 0 16px 0 color('black', 0.07);

    &--without-background {
      background-color: initial;
      box-shadow: initial;
      padding: initial;
    }
  }

  &__action-buttons {
    display: flex;
    flex-direction: row;
    grid-column-gap: 12px;
    flex: 0 0 auto;
  }

  &__name {
    @include fontBold24;
    color: color(primary-blue);
    margin-left: 10px;
  }

  &__full-name {
    @include font16;
    padding: 8px;
    color: color(primary-blue);
  }

  &__actions {
    margin-right: 32px;
    &:empty {
      display: none;
    }
  }

  &__back {
    @include fontSemi16;

    color: color('primary-black');
    display: inline-flex;
    align-items: center;
    gap: 4px;
    cursor: pointer;
  }

  .form-button--disabled {
    pointer-events: none;
  }
}
</style>
