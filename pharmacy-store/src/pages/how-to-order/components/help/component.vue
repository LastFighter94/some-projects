<template>
  <div :class="b(true)">
    <p :class="b('title')">Помощь</p>
    <div :class="b('description')">
      <p>
        Любые вопросы, связанные с оформлением и исполнением заказа, вы можете
        задать по телефону +7 (495) 797-63-36 в Москве и Московской области или
        +7 (812) 449-63-36 в Санкт-Петербурге и Ленинградской области. Наш
        клиентский центр работает ежедневно и круглосуточно
      </p>
      <p>
        Вы можете направить ваши вопросы, претензии, пожелания через
        <NuxtLink :class="b('link')" :to="routerPath.feedback()">
          форму обратной связи сайта.
        </NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { routerPath } from '@/router';
import { useStyle } from '@/shared/lib/style';

const { b } = useStyle('help');
</script>

<style scoped lang="scss">
$block: 'help';

.#{$block} {
}

.#{$block}--theme--gz {
  .#{$block} {
  }
}

.#{$block}--theme--366 {
  margin-bottom: 50px;
  .#{$block} {
    &__title {
      @include fontMedH2(1.2);
      margin-bottom: 20px;
    }

    &__description {
      @include fontCapture(19px);
      display: flex;
      flex-direction: column;
      gap: 10px;

      @include tablet {
        @include fontRegular;
      }
    }

    &__link {
      text-decoration: underline;
      color: color(primary);

      @include hover {
        color: color(secondary);
      }
    }
  }
}
</style>
