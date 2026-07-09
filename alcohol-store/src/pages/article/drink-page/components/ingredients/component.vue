<template>
  <div :class="b()">
    <p :class="b('title')">Ингредиенты</p>

    <div :class="b('info')">
      <div
        v-for="info in ingredientsData"
        :key="info.id"
        :class="b('ingredient-content')"
      >
        <p :class="b('text')">{{ info.label }}</p>
        <span :class="b('dotted')" />
        <p :class="b('value')">
          {{ info.value }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ingredientsData } from '~/pages/article/drink-page/components/ingredients/model';
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('drink-page-ingredients');
</script>

<style scoped lang="scss">
$block: 'drink-page-ingredients';

.#{$block} {
  max-width: 343px;

  @include small-desktop {
    max-width: 370px;
  }

  &__title {
    color: color(dark-violet);
    font-size: 22px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      font-size: 24px;
    }
  }

  &__info {
    margin-top: 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;

    @include small-desktop {
      margin-top: 24px;
    }
  }

  &__ingredient-content {
    display: flex;
    align-items: flex-end;
    width: 100%;
    min-height: 20px;
  }

  &__dotted {
    flex: 1;
    border-bottom: 1px dotted color(low-violet);
    margin: 0 4px;
    transform: translateY(-1px);
  }

  &__text {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      letter-spacing: 0.16px;
    }
  }

  &__value {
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
</style>
