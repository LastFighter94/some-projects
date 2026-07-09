<template>
  <div :class="b(true)">
    <div :class="b('content')">
      <p :class="b('title')">{{ title }}</p>
      <div v-if="isDefaultTheme" :class="b('description')">
        <p>
          Редкие препараты, новинки из мира красоты и здоровья, любые
          необходимые каждый день лекарства теперь доступнее благодаря
          онлайн-сервису 366.ru.
        </p>
        <p>
          Забудьте о походах по аптекам и очередях — вы можете выбрать и
          заказать нужный вам товар он-лайн или по телефону, а потом забрать его
          в любое время в ближайшей удобной для вас
          <NuxtLink :class="b('link')" :to="routerPath.aptekiMap()">
            аптеке.
          </NuxtLink>
        </p>
        <p>
          Кроме того, к вашим услугам на сайте каждый месяц новые скидки, акции
          и спецпредложения, от которых сложно отказаться;
        </p>
        <p>Будьте здоровы и экономьте вместе с 366.ru!</p>
      </div>

      <div v-else :class="b('description')">
        <p>
          Мы хотим сделать Ваше посещение аптек «Горздрав» удобным и быстрым. Вы
          можете забронировать товары в ближайшей аптеке, где они есть в наличии
          и забрать через час. А если нужного лекарства поблизости не оказалось,
          просто сделайте интернет-заказ. Мы доставим его в удобную аптеку уже
          на следующий день.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { routerPath } from '@/router';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const title = computed(() => {
  return isDefaultTheme
    ? 'Как выгодно заказать лекарства и косметику?'
    : 'Как сделать заказ?';
});

const { b } = useStyle('introduction');
</script>

<style scoped lang="scss">
$block: 'introduction';

.#{$block} {
  &__content {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  &__description {
    @include fontRegular;
  }
}

.#{$block}--theme--gz {
  margin-bottom: 25px;

  .#{$block} {
    &__title {
      @include fontMedH3Little;

      @include tablet {
        @include fontMedH2;
      }
    }
  }
}

.#{$block}--theme--366 {
  margin-bottom: 15px;

  @include tablet {
    margin-bottom: 30px;
  }

  .#{$block} {
    &__title {
      @include fontH2;
    }

    &__description {
      color: color(grey-dim);
    }

    &__link {
      color: color(primary);
      text-decoration: underline;

      @include hover {
        color: color(secondary);
      }
    }
  }
}
</style>
