<template>
  <div :class="b('')">
    <div :class="b('title-block')">
      <div :class="b('title')">Что изменилось?</div>
      <div :class="b('sub-title')">Это поможет нам улучшить сервис</div>
    </div>

    <template
      v-for="stopReasonObj in stopReasonsArrDict"
      :key="stopReasonObj.id"
    >
      <UiRadioButton
        :value="stopReasonId"
        :model-value="stopReasonObj.id"
        :label="stopReasonObj.reasonType"
        :sub-label="stopReasonObj.description"
        @click="
          () => {
            stopReasonId = stopReasonObj.id;
            emit('set-stop-reason', stopReasonObj.id);
          }
        "
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { UiRadioButton } from '~/shared/ui/radio-button';

const emit = defineEmits<{
  (e: 'set-stop-reason', value: number): void;
}>();

const stopReasonId = ref<number>(0);

const { b } = useStyle('stop-subscription-step-two-logic');

// todo - по-хорошему надо из словаря все это дело получать
const stopReasonsArrDict = [
  {
    id: 1,
    reasonType: 'Технические проблемы',
    description: 'Ломается/быстро разряжается/негде заряжать',
  },
  {
    id: 2,
    reasonType: 'Стало сложно оплачивать подписку',
    description: 'Сейчас не получается тратить столько денег',
  },
  {
    id: 3,
    reasonType: 'Перестал работать курьером',
    description: 'Уволился или условия работы изменились',
  },
  {
    id: 4,
    reasonType: 'Подписка временно не нужна',
    description: 'Уезжаю или беру перерыв',
  },
  {
    id: 5,
    reasonType: 'Другое',
    description: '',
  },
];
</script>

<style scoped lang="scss">
$block: 'stop-subscription-step-two-logic';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 16px;

  &__title-block {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__title {
    color: color('base-color');
    font-size: 20px;
    font-style: normal;
    font-weight: 500;
    line-height: 120%; /* 24px */
    letter-spacing: -0.2px;
    font-family: 'HeadingNow', sans-serif;
  }

  &__sub-title {
    color: color('base-secondary');
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 140%; /* 19.6px */
    letter-spacing: 0.12px;
  }
}
</style>
