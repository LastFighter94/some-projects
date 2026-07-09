<template>
  <div :class="b(true)">
    <div :class="b('left')">
      <p :class="b('text')">Договор-оферта</p>
      <p :class="b('sub-text')">Политика конфиденциальности</p>
    </div>
    <div :class="b('right')">
      <p :class="b('copyright')">
        © 2008—2024 «WineStreet». Все права защищены.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('footer-legal');
</script>

<style scoped lang="scss">
$block: 'footer-legal';

.#{$block} {
  display: flex;
  flex-direction: column;
  padding: 24px 16px;

  @include small-desktop {
    display: flex;
    flex-direction: row-reverse;
    justify-content: space-between;
    padding: 12px 33px;
  }

  &__left {
    @include small-desktop {
      display: flex;
      gap: 24px;
    }
  }

  &__text,
  &__sub-text,
  &__copyright {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;
    cursor: pointer;
    transition: color 0.2s;

    @include small-desktop {
      line-height: 130%;
    }

    &:hover {
      color: color(bluebell);
    }
  }

  &__text {
    margin-bottom: 6px;

    @include small-desktop {
      margin-bottom: inherit;
    }
  }

  &__sub-text {
    margin-bottom: 16px;

    @include small-desktop {
      margin-bottom: inherit;
    }
  }
}
</style>
