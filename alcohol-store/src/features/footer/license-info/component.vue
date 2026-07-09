<template>
  <div :class="b(true)">
    <div :class="b('restriction')">18+</div>
    <p :class="b('info')">
      Продажа спиртных напитков несовершеннолетним лицам запрещена. Обращаем
      ваше внимание на то, что данный интернет-сайт носит исключительно
      информационный характер и ни при каких условиях информационные материалы и
      цены, размещенные на сайте, не является публичной офертой, определяемой
      положениями Статьи 437 Гражданского кодекса РФ. В соответствии с
      рекомендациями ФС РАР уведомляем: алкогольная продукция может быть
      приобретена непосредственно в магазинах WineStreet. ООО «Прошянский
      коньячный завод», ИНН 5029113285, лицензия: 50РПА0020372 от 16.04.2024
      119435, МО, г. Пушкино, территория 33-й км автодороги М8 Холмогоры,
      строение 16/6, помещение 2, время работы: пн-пт с 9:00 до 18:00.
    </p>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('license-info');
</script>

<style scoped lang="scss">
$block: 'license-info';

.#{$block} {
  padding: 24px 16px 32px 16px;
  background-color: color(light-grey);

  @include small-desktop {
    padding: 24px 33px 40px 33px;
    display: flex;
    gap: 24px;
  }

  &__restriction {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 38px;
    height: 38px;
    border-radius: 50%;
    border: 1px solid color(dark-grey);
    font-size: 14px;
    font-weight: 600;
    line-height: 140%;
    color: color(dark-grey);
    margin-bottom: 10px;

    @include small-desktop {
      min-width: 38px;
    }
  }

  &__info {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      line-height: 130%;
    }
  }
}
</style>
