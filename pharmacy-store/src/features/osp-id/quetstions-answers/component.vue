<template>
  <div :class="b(true)">
    <p :class="b('title')">Часто задаваемые вопросы</p>

    <div :class="b('description')">
      <div>
        <p :class="b('question')">
          Какие формы выпуска {{ productName }} доступны в аптеках Горздрав?
        </p>
        <p :class="b('answer')">
          Лекарственные формы выпуска {{ productName }}:
          {{ productForms.join(', ') }}.
        </p>
      </div>
      <div v-if="!withReceipt">
        <p :class="b('question')">Имеется доставка на дом?</p>
        <p :class="b('answer')">
          У нас можно заказать {{ productName }} с доставкой на дом.
        </p>
      </div>
      <div>
        <p :class="b('question')">
          Какие компании производители у {{ productName }}?
        </p>
        <p :class="b('answer')">
          Список производителей {{ productName }}: {{ formattedManufactures }}.
        </p>
      </div>
      <div>
        <p :class="b('question')">Как заказать {{ productName }} дешево?</p>
        <p :class="b('answer')">
          Для получения скидок станьте участником
          <span :class="b('link')" @click="goLoyaltyPage">
            бонусной программы «Горздрав» </span>.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { navigateTo } from 'nuxt/app';
import { PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { routerPath } from '@/router';

const props = defineProps({
  productName: {
    type: String,
    default: '',
  },
  withReceipt: {
    type: Boolean,
    default: false,
  },
  productForms: {
    type: Array as PropType<string[]>,
    default: () => [],
  },
  manufactures: {
    type: Array as PropType<string[]>,
    default: () => [],
  },
});

const formattedManufactures = computed(() => {
  return Array.from(
    new Set(props.manufactures.filter((manufacturer) => manufacturer !== '')),
  ).join(', ');
});

const { b } = useStyle('questions-answers');

function goLoyaltyPage() {
  navigateTo(routerPath.loyaltyProgram());
}
</script>

<style scoped lang="scss">
$block: 'questions-answers';

.#{$block} {
  padding: 0 10px;
  margin-top: 12px;

  @include tablet {
    margin-top: 0;
  }

  @include small-desktop {
    padding: 0 24px;
  }

  &__description {
    display: flex;
    flex-direction: column;
    gap: 10px;

    @include tablet {
      gap: 20px;
    }
  }
  &__title {
    @include fontBoldRegular;
    margin-bottom: 16px;

    @include tablet {
      @include fontMedH3;
      line-height: 36px;
    }
  }

  &__question {
    @include fontMedCapture;
    line-height: 20px;

    @include tablet {
      @include fontMedRegular;
      margin-bottom: 8px;
    }
  }

  &__answer {
    @include fontCapture(20px);

    @include tablet {
      @include fontRegular;
    }
  }

  &__link {
    cursor: pointer;
    text-decoration: inherit;

    @include hover {
      color: color(secondary);
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__link {
      color: color(raiden-blue);

      @include hover {
        color: color(secondary);
      }
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__link {
      color: color(primary);

      @include hover {
        color: color(secondary);
      }
    }
  }
}
</style>
