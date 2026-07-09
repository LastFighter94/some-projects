<template>
  <label :class="b('wrapper', { disabled: props.disabled })">
    <div
      :class="b(true, { active: activeToggle, disabled: props.disabled })"
      @click="clicked"
    >
      <div
        :class="b('toggle', { active: activeToggle, disabled: props.disabled })"
      />
    </div>
    <span :class="b('label', { disabled: props.disabled })">
      {{ label }}
    </span>
  </label>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '@/shared/lib/style';

const props = defineProps({
  toggle: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  label: {
    type: String,
    default: 'Label', // Текст лейбла
  },
});

const emit = defineEmits<{ (e: 'changeToggle', toggle: boolean): void }>();

const activeToggle = ref(props.toggle);

function clicked() {
  if (props.disabled) return;
  activeToggle.value = !activeToggle.value;
  emit('changeToggle', activeToggle.value);
}

const { b } = useStyle('toggle-switcher');
</script>

<style scoped lang="scss">
$block: 'toggle-switcher';

.#{$block} {
  position: relative;
  width: 32px; /* Mobile first default */
  height: 20px; /* Mobile first default */
  background-color: color('grey-line');
  border-radius: 10px; /* Половина высоты 20px, чтобы было идеально кругло */
  transition: 0.3s;
  cursor: pointer; /* Добавлено, чтобы показать интерактивность */

  @include tablet {
    width: 40px;
    height: 24px;
    border-radius: 12px; /* Половина высоты 24px */
  }

  @include hover {
    background-color: color('bluebell');
  }

  &--active {
    background-color: color('amethyst-purple');

    @include hover {
      background-color: color('bluebell');
    }
  }

  &--disabled {
    background-color: color('wisteria-cloud');
    cursor: not-allowed;
    pointer-events: none; /* Добавлено, чтобы отключить все события мыши */

    @include hover {
      background-color: color(
        'wisteria-cloud'
      ); // отключаем hover эффект при disabled
    }
  }

  &__toggle {
    position: absolute;
    top: 2px;
    left: 2px;
    width: 16px; /* (20px - 2*2px) для мобильного */
    height: 16px; /* (20px - 2*2px) для мобильного */
    background-color: color('white');
    border-radius: 50%;
    transition: left 0.3s;

    @include tablet {
      width: 20px; /* (24px - 2*2px) для планшета */
      height: 20px; /* (24px - 2*2px) для планшета */
      // left: 2px; /* Сохраняем отступ 2px для планшета */
      // top: 2px; /* Сохраняем отступ 2px для планшета */
    }

    &--disabled {
      cursor: not-allowed;
    }

    &--active {
      left: 14px; /* Mobile: (32px - 16px - 2px_right_padding) = 14px */

      @include tablet {
        left: 18px; /* Tablet: (40px - 20px - 2px_right_padding) = 18px */
      }
    }
  }
}

.#{$block}__wrapper {
  display: inline-flex;
  align-items: center;
  cursor: pointer;

  &--disabled {
    cursor: not-allowed;
    pointer-events: none;
  }
}

.#{$block}__label {
  margin-left: 8px;
  user-select: none;
  font-size: 14px;

  &--disabled {
    color: color('wisteria-cloud');
  }

  @include tablet {
    font-size: 16px;
  }
}
</style>
