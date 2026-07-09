<template>
  <div :class="b()">
    <p :class="b('title')">Введите код из СМС</p>
    <p :class="b('text')">
      Мы отправили код на номер <span :class="b('bold')">+7 920 123-45-67</span>
    </p>

    <p :class="b('change-number')" @click="onEditPhoneNumber">Изменить номер</p>
    <div :class="b('code-block')">
      <UiPhoneCodeSquare v-for="(item, index) in 4" :key="index" />
    </div>

    <p v-if="isCounting" :class="b('get-new-code')">
      Получить новый код через {{ seconds }} секунд
    </p>
    <UiButton
      v-else
      :class="b('button')"
      :size="BtnSizes.VerySlim"
      name="Получить новый код"
      @click="onResend"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch } from 'vue';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import { UiPhoneCodeSquare } from '~/shared/ui/ui-input/phone-code-square';
import { useStyle } from '~/shared/lib/style';

const props = withDefaults(
  defineProps<{
    active?: boolean;
  }>(),
  {
    active: false,
  },
);

const emits = defineEmits<{
  (event: 'resend'): void;
  (event: 'change-number'): void;
  (event: 'edit-phone-number'): void;
}>();

const duration = 90;

const seconds = ref<number>(duration);
const isCounting = ref<boolean>(true);
let intervalId: number | undefined;

function clear() {
  if (intervalId !== undefined) {
    clearInterval(intervalId);
    intervalId = undefined;
  }
}

function start() {
  clear();
  seconds.value = duration;
  isCounting.value = true;

  intervalId = window.setInterval(() => {
    if (seconds.value > 0) {
      seconds.value -= 1;
    }
    if (seconds.value === 0) {
      isCounting.value = false;
      clear();
    }
  }, 1000);
}

function onResend() {
  start();
}

function onEditPhoneNumber() {
  emits('edit-phone-number');
}

onMounted(() => {
  if (props.active) start();
});

onBeforeUnmount(clear);

watch(
  () => props.active,
  (val) => {
    if (val) start();
    else clear();
  },
);

const { b } = useStyle('get-code-modal');
</script>

<style scoped lang="scss">
$block: 'get-code-modal';

.#{$block} {
  width: 100%;
  &__title {
    color: color(dark-violet);
    font-size: 22px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      font-size: 24px;
    }
  }

  &__text {
    margin-top: 16px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include small-desktop {
      margin-top: 12px;
      font-size: 16px;
      line-height: 140%;
      letter-spacing: 0.16px;
    }
  }

  &__bold {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;

    @include small-desktop {
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__change-number {
    margin-top: 16px;
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
    cursor: pointer;
    transition: color 0.3s;

    @include small-desktop {
      margin-top: 12px;
      font-size: 16px;
      line-height: 140%;
    }

    @include hover {
      color: color(bluebell);
    }
  }

  &__code-block {
    margin-top: 32px;
    display: flex;
    justify-content: center;
    gap: 12px;

    @include small-desktop {
      margin-top: 24px;
      gap: 16px;
    }
  }

  &__get-new-code {
    width: 100%;
    text-align: center;
    margin-top: 16px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include small-desktop {
      font-size: 16px;
      line-height: 140%;
      letter-spacing: 0.16px;
    }
  }

  &__button {
    margin-top: 12px;
    width: 100%;
    height: 46px;

    @include small-desktop {
      margin-top: 16px;
      height: 50px;
    }
  }
}
</style>
