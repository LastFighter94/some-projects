<template>
  <div :class="b()">
    <h3>Рекомендации по выбору вина</h3>

    <h4>Цвет</h4>

    <p>
      Значительную долю вин составляют красные и белые, розовые вина встречаются
      достаточно редко. Примечательно, что белые вина могут быть изготовлены не
      только из белого, но и из красного винограда.
    </p>

    <h4>Виноград</h4>

    <p>
      Различают сортовые вина — произведенные на 100% из винограда одного сорта
      и смешанные (купажированные или блендированные), когда в состав входит 2 и
      более сорта.
    </p>

    <span>Читать больше</span>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('wine-recommendations');
</script>

<style scoped lang="scss">
$block: 'wine-recommendations';

.#{$block} {
  font-family: Manrope, serif;
  margin-top: 20px;
  max-width: 669px;

  @include tablet {
    margin-top: 80px;
  }

  > h3 {
    color: color('text-pr');
    font-size: 24px;
    margin-bottom: 20px;
    font-style: normal;
    font-weight: 700;
    line-height: 120%; /* 28.8px */
  }

  > h4 {
    color: color('text-pr');
    font-size: 18px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%; /* 25.2px */
    margin-bottom: 8px;
  }

  > p,
  span {
    color: color('dark-grey');
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 22.4px */
    letter-spacing: 0.16px;
  }

  > p {
    margin-bottom: 8px;
  }

  > span {
    color: color('amethyst-purple');
  }
}
</style>
