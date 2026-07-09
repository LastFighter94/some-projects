<template>
  <div :class="b()">
    <table :class="b('table')">
      <thead>
        <tr :class="b('row-top')">
          <th :class="[b('sticky-col'), b('sticky-col-top'), b('text-purple')]">
            Тип алкоголя
          </th>
          <th :class="[b('fixed-col'), b('text-purple')]">Бутылки</th>
          <th :class="[b('fixed-col'), b('text-purple')]">Объем</th>
          <th :class="[b('fixed-col'), b('text-purple')]">Бюджет</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(item, index) in tableData"
          :key="item.name"
          :class="[
            b('table-row'),
            index === tableData.length - 1 ? b('table-last-row') : '',
            item.disabled ? b('grey-row') : '',
          ]"
        >
          <td
            :class="[
              b(
                index === tableData.length - 1
                  ? 'last-sticky-col'
                  : 'sticky-col',
              ),
              item.disabled
                ? b('text-grey')
                : index === tableData.length - 1
                  ? b('text')
                  : b('text-purple'),
            ]"
          >
            {{ item.name }}
          </td>
          <td
            :class="
              item.disabled
                ? b('text-grey')
                : index === tableData.length - 1
                  ? b('text')
                  : b('text-purple')
            "
          >
            {{ item.bottles }}
          </td>
          <td
            :class="
              item.disabled
                ? b('text-grey')
                : index === tableData.length - 1
                  ? b('text')
                  : b('text-purple')
            "
          >
            {{ item.volume }}
          </td>
          <td
            :class="
              item.disabled
                ? b('text-grey')
                : index === tableData.length - 1
                  ? b('text')
                  : b('text-purple')
            "
          >
            {{ item.budget }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { tableData } from '~/pages/calculator/components/summary-table/model';
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('alcohol-summary-table');
</script>

<style scoped lang="scss">
$block: 'alcohol-summary-table';

.#{$block} {
  width: 100%;
  overflow-x: auto;
  margin-top: 20px;
  border: 1px solid color(low-grey);
  border-radius: 12px;

  &__table {
    border-collapse: collapse;
    min-width: 500px;
    width: 100%;

    thead {
      background: color(light-violet);
    }
  }

  &__row-top {
    background-color: color(ghost-lavender);
  }

  &__table-row {
    border-bottom: 1px solid color(low-grey);
  }

  &__grey-row {
    background-color: color(light-grey);
  }

  &__table-last-row {
    background-color: color(amethyst-purple);
    color: color(white);
  }

  &__sticky-col,
  &__last-sticky-col {
    background-color: color(white);
    position: sticky;
    left: 0;
    z-index: 2;
    font-weight: 600;
    text-align: left;
    width: 30%;

    @include small-desktop {
      width: unset;
    }
  }

  &__sticky-col-top {
    background-color: color(ghost-lavender);
  }

  &__last-sticky-col {
    background-color: color(amethyst-purple);
  }

  &__fixed-col {
    text-align: start;
  }

  &__text-purple,
  &__text,
  &__text-grey {
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
    padding: 18px 16px;

    @include small-desktop {
      font-size: 16px;
      line-height: 140%;
      padding: 17px 16px;
    }
  }

  &__text-purple {
    color: color(amethyst-purple);
  }

  &__text {
    color: color(white);
  }

  &__text-grey {
    background-color: color(light-grey);
    color: color(dark-grey);
  }
}
</style>
