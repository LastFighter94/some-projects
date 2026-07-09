<template>
  <div class="q-py-lg column items-center">
    <div
      :class="`text-center text-negative text-h7 q-mb-md
        ${labelClass} ${msg ? 'cursor-pointer' : ''}`"
      @click="showAndCopyError"
    >
      <q-tooltip v-if="!isShowError && msg">{{ msg }}</q-tooltip>
      {{ label }}
      <div
        v-if="isShowError && msg"
        class="text-caption q-py-sm full-width overflow-hidden"
      >
        <p>{{ msg }}</p>
        <p v-show="false">{{ stack }}</p>
      </div>
    </div>
    <div class="flex-center column q-gutter-md">
      <q-btn
        v-if="errorCode === 401"
        flat
        class="back-btn q-mb-sm"
        label="Авторизация"
        href="/login"
      />
      <q-btn
        v-if="props.noMain !== true"
        flat
        class="back-btn q-mb-sm"
        label="На главную"
        to="/"
      />
      <q-btn
        v-if="props.back"
        flat
        class="back-btn q-mb-sm"
        label="Назад"
        @click="router.back"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useNotify } from 'src/composables/useNotify';
import { computed, ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { ApiError } from 'src/api/coreApi';

const router = useRouter();
const route = useRoute();
const { notifySuccess } = useNotify();

const props = defineProps<{
  label?: string;
  back?: boolean;
  noMain?: boolean;
  noLogin?: boolean;
  noLoginRedirect?: boolean;
  labelClass?: string;
  error?: Error | unknown;
}>();

const messages: Record<number, string> = {
  401: 'Вы не авторизованы',
  403: 'Нет доступа',
  404: 'Данные не найдены',
  422: 'Неверные данные',
  429: 'Слишком много запросов',
  500: 'Внутренняя ошибка сервера',
  503: 'Сервис временно недоступен',
  520: 'Неизвестная ошибка',
};

const isShowError = ref(false);
const errorCode = computed<number>(() =>
  props.error instanceof ApiError && 'code' in props.error
    ? (props.error.code ?? 520)
    : 520,
);

const msg = computed(() =>
  props.error instanceof ApiError && props.error.name === 'ApiError'
    ? props.error.message
    : '',
);

const stack = computed(() =>
  props.error instanceof Error ? props.error.stack : '',
);

const label = computed(() => {
  if (props.label) {
    return props.label;
  }

  return messages[errorCode.value] ?? 'ошибка получения данных';
});

async function showAndCopyError() {
  if (!msg.value || isShowError.value) {
    return;
  }

  isShowError.value = true;

  try {
    await navigator.clipboard.writeText(`${msg.value}\n${stack.value}`);
    notifySuccess('Текст ошибки скопирован в буфер обмена');
  } catch (error) {
    console.error(error);
  }
}

onMounted(() => {
  if (!props.noLoginRedirect && errorCode.value === 401) {
    router.push({ name: 'login', query: { next: route.fullPath } });
  }
});
</script>

<style scoped lang="scss">
.back-btn {
  padding: 0 20px;
  color: $accent;
  &:hover {
    background-color: #ffffff1a !important;
  }
}
</style>
