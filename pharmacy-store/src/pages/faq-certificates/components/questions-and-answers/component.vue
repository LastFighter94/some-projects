<template>
  <div :class="b()">
    <p :class="b('title')">
      Вопросы и ответы по сертификатам интернет-аптеки Горздрав
    </p>

    <div :class="b('blocks')">
      <div v-for="(block, index) in list" :key="index">
        <p :class="b('question')">{{ block.title }}</p>
        <p :class="b('answer')">{{ block.description }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '@/shared/lib/style';

const list = ref([
  {
    title: 'Где я могу купить подарочный сертификат?',
    description: 'Приобрести подарочный сертификат можно на кассах в аптеках',
  },
  {
    title: 'Когда я могу воспользоваться подарочным сертификатом?',
    description:
      'Подарочный сертификат активируется сразу после оплаты на кассе. Действует в течение 3 лет.',
  },
  {
    title: 'Где я могу расплатиться подарочным сертификатом?',
    description:
      'Используйте подарочный сертификат для оплаты товаров в любой аптеке ГОРЗДРАВ.',
  },
  {
    title: 'Можно ли оплатить сертификатом часть покупки?',
    description:
      'Любым подарочным сертификатом можно полностью оплатить покупки, а также произвести частичную оплату суммы покупки.',
  },
  {
    title: 'Какую сумму я могу внести на карту подарочного сертификата?',
    description:
      'Подарочные сертификаты имеют фиксированные суммы: 500, 1000, 3000 и 5000 рублей.',
  },
  {
    title: 'Как я могу проверить баланс подарочного сертификата?',
    description:
      'Проверить остаток на подарочном сертификате можно в аптеке или по телефону 8 800 700-9-300',
  },
  {
    title: 'Каков срок действия подарочного сертификата?',
    description:
      'Подарочный сертификат действителен в течение трех лет с момента приобретения. Остаток денежных средств на подарочном сертификате нельзя обналичить или перечислить на другую карту. Утерянные сертификаты восстановлению или замене не подлежат.',
  },
]);

const { b } = useStyle('questions-and-answers');
</script>

<style scoped lang="scss">
$block: 'questions-and-answers';

.#{$block} {
  padding: 0 16px;

  @include tablet {
    padding: 28px 40px;
  }
  &__title {
    display: none;

    @include tablet {
      display: block;
      margin-bottom: 20px;

      @include fontMed34;
      font-weight: 400;
    }
  }

  &__blocks {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  &__question {
    margin-bottom: 10px;
    @include fontBoldH5;
  }

  &__answer {
    @include fontCapture(19px);

    @include tablet {
      @include fontRegular15;
    }
  }
}
</style>
