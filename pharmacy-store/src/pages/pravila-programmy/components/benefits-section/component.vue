<template>
  <section :class="b(true)">
    <ul :class="b('benefits-list')">
      <li v-for="benefit in benefits" :key="benefit.name" :class="b('benefit')">
        <div :class="b('benefit-icon-container')">
          <UiIcon
            :class="b('benefit-icon')"
            :name="benefit.icon"
            width="36"
            height="36"
          />
        </div>
        <h3 :class="b('toxic-title')">{{ benefit.name }}</h3>
        <p :class="b('benefit-description')">
          {{ benefit.description }}
        </p>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
import { UiIcon } from '@/shared/ui/icon';
import { useStyle } from '@/shared/lib/style';
import { benefits } from '@/pages/pravila-programmy/model';

const { b } = useStyle('benefits-section');
</script>

<style scoped lang="scss">
$block: benefits-section;

.#{$block} {
  padding: 20px 16px;
  background: color(darkest-blue);
  display: flex;
  justify-content: center;

  @include tablet {
    padding: 60px 110px;
  }

  @include desktop {
    padding: 60px 140px;
  }

  &__benefits-list {
    list-style-type: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 0;
    width: 100%;
    max-width: 1400px;

    @include small-tablet {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      grid-template-rows: repeat(2, 1fr);
    }

    @include small-desktop {
      display: flex;
      flex-direction: row;
    }

    @include desktop {
      justify-content: space-between;
    }
  }

  &__benefit {
    max-width: 220px;
    min-width: 220px;
    margin-bottom: 16px;

    @include small-tablet {
      place-self: center;
    }
  }

  &__benefit-icon-container {
    width: 70px;
    height: 70px;
    margin: 0 auto 16px;
    background: color(blue-cream, 0.3);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__benefit-description {
    @include fontRegular;
    line-height: 24px;
    color: color(white-light);
    text-align: center;
  }

  &__benefit-icon {
    color: color(toxic-green);
  }

  &__toxic-title {
    @include fontBoldH4;
    line-height: 28px;
    color: color(toxic-green);
    text-align: center;
    margin-bottom: 16px;
  }
}
</style>
