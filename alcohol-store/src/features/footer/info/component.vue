<template>
  <div :class="b(true)">
    <p :class="b('email')">info@winestreet.ru</p>
    <p :class="b('phone-number')">+7 495 149-97-79</p>
    <p :class="b('description')">Ежедневно, 09:00–22:00 мск</p>
    <UiButton
      :size="BtnSizes.Expends"
      name="Заказать звонок"
      :class="b('request-call')"
    />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import { UiButton } from '~/shared/ui/ui-button/button';

const { b } = useStyle('footer-info');
</script>

<style scoped lang="scss">
$block: 'footer-info';

.#{$block} {
  margin: 32px 0;

  @include small-desktop {
    max-width: 262px;
    margin: unset;
  }

  &__email,
  &__phone-number {
    color: color(amethyst-purple);
    font-size: 18px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      font-size: 20px;
      line-height: 130%;
    }
  }

  &__phone-number {
    margin: 12px 0 8px 0;
    @include small-desktop {
      line-height: 140%;
    }
  }

  &__description {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;
  }

  &__request-call {
    margin-top: 16px;
    @include small-desktop {
      margin-top: 24px;
    }
  }
}
</style>
