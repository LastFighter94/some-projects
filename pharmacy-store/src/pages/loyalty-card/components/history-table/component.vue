<template>
  <div :class="b(true)">
    <template v-if="history?.operations?.items.length">
      <div :class="[b('table-container'), b('headers-container')]">
        <div
          v-for="title in headers"
          :key="title"
          :class="b('cell', { type: 'header' })"
        >
          {{ title }}
        </div>
      </div>

      <div
        v-for="(operation, index) in history?.operations?.items"
        :key="index"
        :class="[b('table-container'), b('stroke-container')]"
      >
        <div :class="b('cell')">
          <template v-if="isDefaultTheme">
            {{ getDateWithMonth(new Date(operation.date)) }}
            {{ new Date(operation.date).getFullYear() }}
          </template>
          <template v-else>
            {{ formatDate(new Date(operation.date)) }}
          </template>
        </div>

        <div :class="b('cell')">
          {{ operation.descriptionHTML }}
        </div>

        <div
          :class="[
            b('cell'),
            b('bonuses', {
              emo: operation.bonuses > 0 ? 'positive' : 'negative',
            }),
          ]"
        >
          {{ operation.bonuses }}
        </div>
      </div>
    </template>

    <div v-else :class="b('empty-history-block')">
      <p :class="b('empty-text')">
        {{ $t('bonusProgram.failedHistory') }}
      </p>
      <FormButton
        :class="b('button')"
        @click="navigateTo(routerPath.loyaltyCard())"
      >
        {{ $t('bonusProgram.reloadPage') }}
      </FormButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRuntimeConfig } from 'nuxt/app';
import { FormButton } from '@/shared/ui/form/button';
import { useStyle } from '@/shared/lib/style';
import { ILoyaltyCardHistory } from '@/entities/user/model';
import { getDateWithMonth } from '@/shared/lib/date.ts';
import { routerPath } from '@/router';

defineProps({
  history: {
    type: Object as PropType<ILoyaltyCardHistory | null>,
    default: () => null,
  },
});

const { t } = useI18n();
const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const headers = [
  t('bonusProgram.date'),
  isDefaultTheme ? t('bonusProgram.operation') : t('bonusProgram.info'),
  t('bonusProgram.bonuses'),
];

function formatDate(date: Date) {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();

  return `${day}.${month}.${year}`;
}

const { b } = useStyle('loyalty-card-history-table');
</script>

<style scoped lang="scss">
$block: loyalty-card-history-table;

.#{$block} {
  &__empty-history-block {
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }

  &__empty-text {
    @include fontRegular;
    line-height: 24px;
    margin-bottom: 22px;
  }

  &__table-container {
    display: grid;
    grid-template-areas: '. . .';
  }

  &__headers-container {
    background: color(blue-sky);
  }

  &__cell {
    display: flex;
    align-items: center;
    padding: 0 20px;
  }

  &__stroke-container {
    background: color(white-light);
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__bonuses {
      @include fontBoldCapture;
      line-height: 20px;

      &--emo--positive {
        color: color(grass-green);
      }

      &--emo--negative {
        color: color(red-filled);
      }
    }

    &__table-container {
      grid-template-rows: 34px;
      grid-template-columns: 1fr 1fr 1fr;
    }

    &__stroke-container {
      &:nth-child(odd) {
        background: color(grey-wild-sand);
      }
    }

    &__cell {
      @include fontCapture;
      line-height: 20px;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__table-container {
      grid-template-rows: minmax(34px, 49px);
      grid-template-columns: 1fr 2fr 1fr;
    }

    &__headers-container {
      background: color(blue-gray-fon);
      height: 38px;
    }

    &__cell {
      @include fontRegular;
      line-height: 24;
      padding: 12px 20px;

      &--type--header {
        padding: 7px 20px;
      }

      &:last-child {
        justify-content: flex-end;
      }
    }

    &__stroke-container {
      border-bottom: 1px solid color(grey-whisper);
    }

    &__bonuses {
      @include fontMedRegular;
      line-height: 24px;

      &--emo--positive {
        color: color(green-txt);
      }

      &--emo--negative {
        color: color(red-plus);
      }
    }
  }
}
</style>
