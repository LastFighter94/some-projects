<template>
  <div :class="b()">
    <div>
      <UiCheckbox
        :label="''"
        :value="ofertaValue"
        :required-field="isRequired && !ofertaValue"
        @update:value="ofertaValue = $event"
        @click.stop
      />
      <span
        :class="b('desktop-text', { isRequired: isRequired && !ofertaValue })"
      >
        Согласен с условиями оферты и согласен на рекуррентные платежи
      </span>

      <span
        :class="b('mobile-text', { isRequired: isRequired && !ofertaValue })"
      >
        Я ознакомился с Договором на использование сервиса и Согласен с
        рекуррентными платежами
      </span>
    </div>

    <div>
      <UiCheckbox
        :label="''"
        :value="notificationsValue"
        :required-field="isRequired && !notificationsValue"
        @update:value="notificationsValue = $event"
        @click.stop
      />

      <span
        :class="
          b('desktop-text', { isRequired: isRequired && !notificationsValue })
        "
      >
        Согласен получать акционные уведомления
      </span>

      <span
        :class="
          b('mobile-text', { isRequired: isRequired && !notificationsValue })
        "
      >
        Я согласен получать информационные и рекламные уведомления
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { UiCheckbox } from '~/shared/ui/checkbox';

const { b } = useStyle('catalog-device-agreements-checkboxes');

const props = defineProps<{
  oferta: boolean;
  notifications: boolean;
  isRequired: boolean;
}>();

const emit = defineEmits<{
  (e: 'update:oferta', value: boolean): void;
  (e: 'update:notifications', value: boolean): void;
}>();

const ofertaValue = computed({
  get: () => props.oferta,
  set: (value: boolean) => emit('update:oferta', value),
});

const notificationsValue = computed({
  get: () => props.notifications,
  set: (value: boolean) => emit('update:notifications', value),
});
</script>

<style scoped lang="scss">
$block: 'catalog-device-agreements-checkboxes';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 12px;
  font-style: normal;
  font-weight: 500;
  line-height: 140%; /* 16.8px */
  letter-spacing: 0.1px;
  color: color('faint-sd');

  > div {
    display: flex;
    gap: 8px;
    align-items: center;
    word-break: break-word;
  }

  &__desktop-text {
    display: none;

    @include desktop {
      display: block;
    }

    &--isRequired {
      color: color('border-accent-error-default');
    }
  }

  &__mobile-text {
    display: block;

    @include desktop {
      display: none;
    }

    &--isRequired {
      color: color('border-accent-error-default');
    }
  }
}
</style>
