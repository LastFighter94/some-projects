<template>
  <div :class="b(true)">
    <label
      v-for="(item, key) in options"
      :key="key"
      :class="
        b('label', {
          disabled: item.disabled,
          active: item.value === inputValue,
        })
      "
    >
      <UiIcon :name="getIcon(item)" width="24" height="24" />
      <input
        v-model="inputValue"
        type="radio"
        name="name"
        :value="item.value"
        @change="onSwitch(item.value, item.disabled)"
      />
      {{ item.text }}
    </label>
  </div>
</template>

<script setup lang="ts">
import { computed, defineEmits, PropType } from 'vue';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { useStyle } from '@/shared/lib/style';
import { DeliveryType } from '@/features/header/region-get-method-modal/model';
import {
  CheckoutSwitcherEvents,
  CheckoutSwitcherOption,
} from '@/features/header/region-get-method-modal/switcher/model';
import { useFavoriteStore } from '@/entities/favorite/store';

const props = defineProps({
  modelValue: {
    type: String as PropType<DeliveryType>,
    default: 'pickup',
  },
  options: {
    type: Array as PropType<CheckoutSwitcherOption[]>,
    default: () => [],
  },
});

const emit = defineEmits(Object.values(CheckoutSwitcherEvents));
const favoriteStore = useFavoriteStore();

const inputValue = computed({
  get() {
    return props.modelValue;
  },
  set(value) {
    emit(CheckoutSwitcherEvents.updateValue, value);
  },
});

const onSwitch = (value: DeliveryType, disabled: boolean) => {
  if (!disabled) {
    favoriteStore.changeSelectedGetMethod(value);
  }
};

function getIcon(item: CheckoutSwitcherOption) {
  return item.icon || IconName.COURIER;
}

const { b } = useStyle('product-switcher');
</script>

<style lang="scss" scoped>
$block: product-switcher;

.#{$block} {
  background: color(grey-wild-sand);
  padding: 2px;
  display: flex;
  color: color(primary);
  @include fontBoldRegular;

  &__label {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 4px;
    padding: 10px 16px;
    @include hover;
  }

  &__label--active {
    background: color(primary) !important;
    border-radius: 100px;
    color: color(white-light) !important;
    margin-right: -2px;
  }

  &__label--disabled {
    color: color(grey-dark-silver);
  }

  input {
    display: none;
  }
}

.#{$block}--theme--gz {
  border-radius: 4px;

  .#{$block} {
    &__label--active {
      border-radius: 4px;
    }
  }
}

.#{$block}--theme--366 {
  border-radius: 100px;
  .#{$block} {
    &__label--active {
      border-radius: 100px;
    }
  }
}
</style>
