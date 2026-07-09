<template>
  <div :class="b(true, { medium })">
    <div
      :class="b('basket-btn', { decrement: true, 'is-loading': isLoading })"
      @click="$emit('remove')"
    >
      <UiSpinLoader v-if="isLoading" :size="20" :class="b('loader')" />
      <span :class="b('basket-btn-text', { 'is-loading': isLoading })">
        {{ isDefaultTheme ? '-1 шт.' : '-' }}
      </span>
    </div>
    <div v-if="isDefaultTheme" :class="b('basket-info')" @click="goToCheckout">
      <h2 :class="b('basket-info-title')">Оформить заказ</h2>
      <p :class="b('basket-info-text')">В корзине {{ count }} шт.</p>
    </div>
    <div v-else :class="b('basket-info')">{{ count }} шт</div>
    <div
      :class="b('basket-btn', { increment: true, 'is-loading': isLoading })"
      @click="$emit('add')"
    >
      <UiSpinLoader v-if="isLoading" :size="20" :class="b('loader')" />
      <span :class="b('basket-btn-text', { 'is-loading': isLoading })">
        {{ isDefaultTheme ? '+1 шт.' : '+' }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { UiSpinLoader } from '@/shared/ui/spin-loader';
import { routerPath } from '@/router';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();
const { b } = useStyle('product-detailed-counter');
defineProps({
  count: {
    type: Number,
    default: 0,
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
  medium: {
    type: Boolean,
    default: false,
  },
});

defineEmits(['add', 'remove']);

function goToCheckout() {
  navigateTo(routerPath.checkout());
}
</script>

<style scoped lang="scss">
$block: product-detailed-counter;

.#{$block} {
  display: flex;
  width: 100%;

  &__basket-btn {
    position: relative;
    cursor: pointer;

    &--is-loading {
      color: transparent;
      cursor: default;
      pointer-events: none;
    }
  }

  &__basket-btn-text {
    &--is-loading {
      color: transparent;
      cursor: default;
      pointer-events: none;
    }
  }

  &__basket-info {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    flex-grow: 1;
    cursor: pointer;
  }

  &__loader {
    position: absolute;
    top: 0;
    bottom: 0;
    right: 0;
    left: 0;
    margin: auto;
    color: color(white-light);
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__basket-btn {
      @include fontMedH1(1);
      display: flex;
      justify-content: center;
      align-items: center;
      width: 65px;
      padding: 0 10px;
      background-color: color(primary);
      color: color(white-light);

      &--decrement {
        border-radius: 4px 0 0 4px;
      }
      &--increment {
        border-radius: 0 4px 4px 0;
      }
    }

    &__basket-btn-text {
      position: absolute;
      top: 47%;
      transform: translateY(-50%);
    }

    &__basket-info {
      @include fontBoldH5;
      background-color: color(grey-wild-sand);
      color: color(mine-shaft);
      padding: 12px 26px;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__basket-btn {
      background: color(raiden-blue);
      padding: 12px 12px 12px 16px;
      color: color(white-light);
      font-size: 16px;
      font-weight: 700;
      line-height: 24px;

      &--decrement {
        border-radius: 100px 0 0 100px;
      }
      &--increment {
        border-radius: 0 100px 100px 0;
      }
    }

    &__basket-info {
      background: color(secondary);
      padding: 8px 26px;
      transition: opacity 0.25s;

      @include hover {
        opacity: 0.7;
      }
    }

    &__basket-info-title {
      color: color(white-light);
      font-size: 14px;
      font-weight: 700;
      line-height: 16px;
    }

    &__basket-info-text {
      color: color(white-light);
      font-size: 12px;
      font-weight: 400;
      line-height: 16px;
    }
  }
}
.#{$block}--theme--366.#{$block}--medium {
  .#{$block} {
    &__basket-btn {
      padding: 12px 4px;
    }
    &__basket-info {
      padding: 8px;
    }
  }
}
</style>
