<template>
  <div :class="b()">
    <table :class="b('priority-table')">
      <thead :class="b('priority-table__head')">
        <tr :class="b('top-line')">
          <th :class="b('priority-table__col-name text-purple')">
            Тип алкоголя
          </th>
          <th :class="b('priority-table__col-priority text-purple')">
            Приоритетность, %
          </th>
        </tr>
      </thead>

      <tbody :class="b('priority-table__body')">
        <tr
          v-for="group in groupsData"
          :key="group.id"
          :class="[
            b('priority-table__row'),
            group.disabled ? null : b('grey-row'),
          ]"
        >
          <td
            :class="[
              b('priority-table__label'),
              group.disabled ? b('text-grey') : b('text-purple'),
            ]"
          >
            {{ group.label }}
          </td>
          <td :class="b('priority-table__control')">
            <UiIndicator v-model="group.value" :disabled="group.disabled" />
            <SvgIcon
              width="16"
              height="16"
              :class="b('icon')"
              name="exit"
              @click="isDeleteModalOpened = true"
            />
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <ModalDialog
    v-model:show="isDeleteModalOpened"
    :view="ModalDialogViews.SECONDARY"
    max-width="460px"
  >
    <template #content>
      <DeleteModal
        title="Удаление типа алкоголя"
        @delete="isDeleteModalOpened = false"
        @cancel="isDeleteModalOpened = false"
      >
        <template #content>
          <p :class="b('modal-text')">
            Вы уверены, что хотите удалить этот тип алкоголя из калькулятора?
            После удаления сделаем пересчет и покажем новые результаты.
          </p>
        </template>
      </DeleteModal>
    </template>
  </ModalDialog>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { SvgIcon } from '~/shared/ui/svg';
import { UiIndicator } from '~/shared/ui/indicator';
import { ModalDialog, ModalDialogViews } from '~/shared/ui/modal/dialog';
import { DeleteModal } from '~/features/delete-modal';
import { groupsData } from '~/pages/calculator/components/result-block/model';
import { useStyle } from '~/shared/lib/style';

const isDeleteModalOpened = ref(false);

const { b } = useStyle('calculator-priority-table');
</script>

<style scoped lang="scss">
$block: 'calculator-priority-table';

.#{$block} {
  border: 1px solid color(low-grey);
  border-radius: 12px;
  overflow: hidden;

  &__priority-table {
    width: 100%;
    border-collapse: collapse;

    &__head {
      background: color(light-violet);
      text-align: left;

      th {
        padding: 18px 16px;
        font-weight: 600;

        @include small-desktop {
          padding: 17px 16px;
        }
      }
    }

    &__row {
      td {
        padding: 18px 16px;
        border-top: 1px solid color(light-grey);

        @include small-desktop {
          padding: 17px 16px;
        }
      }

      &--group {
        font-weight: 600;
      }
    }

    &__label {
      width: 50%;
    }

    &__control {
      display: flex;
      align-items: center;
      gap: 5px;

      @include small-desktop {
        min-height: 57px;
        justify-content: space-between;

        @include hover {
          .#{$block}__icon {
            display: block;
          }
        }
      }
    }
  }

  &__top-line {
    background-color: color(pale-lavender);
  }

  &__grey-row {
    background-color: color(light-grey);
  }

  &__icon {
    color: color(bluebell);
    cursor: pointer;

    @include small-desktop {
      display: none;
    }
  }

  &__text-purple,
  .text-purple {
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 600;
    line-height: 140%;

    @include small-desktop {
      font-size: 16px;
    }
  }

  &__text-grey {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include small-desktop {
      font-size: 16px;
      line-height: 140%;
      letter-spacing: 0.16px;
    }
  }
}
</style>
