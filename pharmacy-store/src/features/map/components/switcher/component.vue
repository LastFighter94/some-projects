<template>
  <div :class="b(true, { secondary: styles === MapSwitcherStyles.SECONDARY })">
    <div
      :class="
        b('content', {
          'content-secondary': styles === MapSwitcherStyles.SECONDARY,
        })
      "
    >
      <label
        v-for="(item, key) in options"
        :key="key"
        :class="b('label', labelActive(item))"
        @click="onSwitch(item.value)"
      >
        <input
          v-model="inputValue"
          type="radio"
          name="name"
          :value="item.value"
        />
        {{ item.text }}
      </label>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, defineEmits, PropType } from 'vue';
import {
  IMapSwitcher,
  MapSwitcherEvents,
  MapSwitcherStyles,
  MapSwitcherType,
} from '@/features/map/components/switcher/model';
import { useStyle } from '@/shared/lib/style';

const props = defineProps({
  modelValue: {
    type: String as PropType<MapSwitcherType>,
    default: 'map',
  },
  options: {
    type: Array as PropType<IMapSwitcher[]>,
    default: () => [],
  },
  styles: {
    type: String as PropType<MapSwitcherStyles>,
    default: MapSwitcherStyles.DEFAULT,
  },
});

const emit = defineEmits(Object.values(MapSwitcherEvents));

function labelActive(item: IMapSwitcher) {
  return {
    active: item.value === inputValue.value,
    secondary: props.styles === MapSwitcherStyles.SECONDARY,
    'secondary-active':
      item.value === inputValue.value &&
      props.styles === MapSwitcherStyles.SECONDARY,
  };
}

const inputValue = computed({
  get() {
    return props.modelValue;
  },
  set(value) {
    emit(MapSwitcherEvents.updateValue, value);
  },
});

const onSwitch = (value: MapSwitcherType) => {
  emit(MapSwitcherEvents.onSwitch, value);
};

const { b } = useStyle('map-switcher');
</script>

<style lang="scss" scoped>
$block: map-switcher;

.#{$block} {
  input {
    display: none;
  }
  display: flex;

  @include tablet {
    justify-content: end;
    width: 100%;
  }

  &__content {
    display: flex;
    width: 100%;
    gap: 2px;

    &--content-secondary {
      background-color: #f0f3f6;
      padding: 4px;
      border-radius: 4px;

      @include tablet {
        background: color(white-light);
        padding: 0;
        border-radius: 100px;
      }
    }
  }

  &--secondary {
    display: flex;
    justify-content: center;
    padding: 0 50px;
    @include tablet {
      padding: 0 !important;
    }
  }
}

.#{$block}--theme--gz {
  order: -1;
  margin-bottom: 24px;

  @include tablet {
    margin-bottom: 0;
    order: unset;
    align-items: end;
    flex-direction: column;
    width: max-content;
  }

  @include small-desktop {
    flex-direction: row;
  }
  .#{$block} {
    &__label:first-child {
      @include tablet {
        border-radius: 4px 0 0 4px;
      }
    }

    &__label:last-child {
      @include tablet {
        border-radius: 0 4px 4px 0;
      }
    }

    &__label {
      width: 100%;
      border-bottom: 2px solid color(grey-silver);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: color(mine-shaft);
      font-size: 16px;
      font-weight: 500;
      line-height: 20px;
      padding-bottom: 4px;
      margin-right: -2px;

      @include tablet {
        border: 1px solid color(grey-silver);

        font-size: 14px;
        padding: 10px 12px;
        font-weight: 700;
        width: 143px;
        white-space: nowrap;
      }
    }

    &__label--active {
      border-bottom: 2px solid color(primary);
      color: color(primary);
      margin-right: -2px;

      @include tablet {
        border: 1px solid color(primary);
      }
    }

    &__label--secondary {
      border: none;
      padding: 10px 0;
      color: color(primary);
      @include fontCapture();
      margin-right: 0;

      @include tablet {
        width: 160px;
        background: #f0f3f6;
      }
    }

    &__label--secondary-active {
      border-radius: 4px;
      color: color(white-light);
      background: color(primary) !important;
    }
  }
}

.#{$block}--theme--366 {
  order: -1;
  background: color(white-light);
  display: flex;
  color: color(mine-shaft);
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  margin-bottom: 24px;

  @include tablet {
    order: unset;
    border: 1px solid color(grey-whisper);
    width: max-content;
    font-size: 16px;
    line-height: 24px;
    margin-left: 30px;
    margin-bottom: 0;
    padding: 2px;
    border-radius: 100px;
  }

  .#{$block} {
    &__label {
      cursor: pointer;
      padding: 0 0 12px 0;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      border-bottom: 2px solid color(grey-wild-sand);

      @include tablet {
        transition:
          background 0.3s ease,
          color 0.3s ease;
        padding: 9px 13px;
        white-space: nowrap;
        border: none;
        border-radius: 100px;
      }
    }

    &__label--active {
      font-weight: 700;
      color: color(raiden-blue);
      border-bottom: 2px solid color(raiden-blue);

      @include tablet {
        color: color(white-light);
        background: color(shamrock);
        border-radius: 100px;
        border-bottom: unset;
      }
    }

    &__label--secondary-active {
      border-radius: 4px;
      @include fontCapture();
      color: color(white-light) !important;
      background: color(primary) !important;

      @include tablet {
        border-radius: 100px;
      }
    }

    &__label--secondary {
      border: none;
      padding: 10px 0;
      color: color(primary);

      @include tablet {
        width: 160px;
      }
    }
  }
}
</style>
