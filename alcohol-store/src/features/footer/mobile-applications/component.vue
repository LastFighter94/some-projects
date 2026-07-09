<template>
  <div :class="b(true)">
    <h3 :class="b('title')">Мобильное приложение</h3>
    <div :class="b('applications')">
      <div :class="b('application')">
        <component :is="SvgIcons.googlePlay" />
        <div :class="b('application-about')">
          <p :class="b('application-label')">Доступно в</p>
          <p :class="b('application-name')">Google Play</p>
        </div>
      </div>
      <div :class="b('application')">
        <component :is="SvgIcons.appStore" />
        <div :class="b('application-about')">
          <p :class="b('application-label')">Загрузите в</p>
          <p :class="b('application-name')">App Store</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { SvgIcons } from '~/shared/ui/svg/model.ts';

const { b } = useStyle('mobile-applications');
</script>

<style scoped lang="scss">
$block: 'mobile-applications';

.#{$block} {
  &__title {
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
    color: color(amethyst-purple);
  }

  &__applications {
    display: flex;
    margin-top: 16px;
    gap: 4px;

    @include small-desktop {
      margin-top: 8px;
    }
  }

  &__application {
    display: flex;
    padding: 4px 10px;
    align-items: center;
    gap: 6px;
    border-radius: 12px;
    background-color: color(white);
    cursor: pointer;

    @include small-desktop {
      padding: 6px 12px;
      gap: 8px;
    }

    svg {
      width: 16px;
      height: 16px;

      @include small-desktop {
        width: 24px;
        height: 24px;
      }
    }
  }

  &__application-label {
    color: color(dark-grey);
    font-size: 12px;
    font-weight: 500;
    line-height: 100%;
  }

  &__application-name {
    color: color(deep-violet);
    font-size: 14px;
    font-weight: 700;
    line-height: 140%;

    @include small-desktop {
      font-size: 16px;
    }
  }
}
</style>
