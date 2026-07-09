<template>
  <UiContainer>
    <div :class="b(true)">
      <div :class="b('wrapper')" @click="onSearch">
        <div :class="b('search')">
          <UiIcon
            :class="b('search-icon')"
            :name="IconName.SEARCH_LARGE"
            width="18"
            height="18"
          />
        </div>
        <input
          v-model="modelValue"
          type="text"
          name="search"
          :placeholder="$t('header.search')"
          :class="b('search-input')"
          @keydown.enter="onSearch"
        />
      </div>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { UiContainer } from '@/shared/ui/blocks/container';
import emitter from '@/utils/globalEventEmitter';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';

const props = defineProps({
  defaultValue: {
    type: String,
    default: '',
  },
});
const emit = defineEmits(['submit']);

const modelValue = ref(props.defaultValue || '');

const onSearch = () => {
  emitter.emit('HeaderSearchModalOpen', true);
  emit('submit', modelValue.value);
};

const { b } = useStyle('home-mobile-search');
</script>

<style scoped lang="scss">
$block: 'home-mobile-search';

.#{$block} {
  position: relative;

  @include small-tablet {
    display: block;
  }

  @include small-desktop {
    display: none;
  }

  &__search-input {
    @include fontRegular;
    width: 100%;
    outline: none;

    &:placeholder-shown {
      text-overflow: ellipsis;
      white-space: nowrap;
      overflow: hidden;
    }
  }

  &__wrapper {
    display: flex;
  }

  &__search {
    order: 2;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}

.#{$block}--theme--366 {
  margin: 20px 0;
  padding: 0 16px;

  .#{$block} {
    &__wrapper {
      align-items: center;
      border-radius: 50px;
      border: 2px solid #669ccd;
      padding: 4px 4px 4px 16px;
    }

    &__search-input {
      order: 1;
      padding: 10px 0;
      border: none;
    }

    &__search {
      padding: 11px;
      background: color(raiden-blue);
      border-radius: 50%;
    }

    &__search-icon {
      color: color(white-light);
    }
  }
}
.#{$block}--theme--gz {
  margin-top: 20px;
  padding: 0 16px;

  @include tablet {
    padding: 0;
  }

  .#{$block} {
    &__wrapper {
      width: 100%;
    }

    &__search-input {
      padding: 10px 24px 10px 13px;
      border: 1px solid color(primary);
      border-top-left-radius: 8px;
      border-bottom-left-radius: 8px;

      &::placeholder {
        color: color(grey-nobel);
      }
    }

    &__search {
      width: 56px;
      background-color: color(primary);
      color: color(white-light);
      border-top-right-radius: 8px;
      border-bottom-right-radius: 8px;
      transition: background-color 0.3s ease;
      cursor: pointer;

      &:hover {
        background-color: color(primary-hover);
      }
    }

    &__search-icon {
      transform: rotate(90deg);
    }

    &__sub-bar {
      display: none;
    }
  }
}
</style>
