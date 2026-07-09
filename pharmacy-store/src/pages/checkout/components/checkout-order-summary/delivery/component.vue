<template>
  <div :class="b(true)">
    <div :class="b('content')">
      <div :class="b('description')">
        <UiIcon
          :name="IconName.BOX"
          width="24"
          height="24"
          :class="b('icon')"
        />
        <p>{{ $t('checkout.orderReadyTime') }}</p>
      </div>
      <div :class="b('description')">
        <UiIcon
          :name="IconName.LOCATION_GREY"
          width="24"
          height="24"
          :class="b('icon')"
        />
        <p>{{ $t('checkout.deliverFromStore') }}</p>
      </div>
      <div :class="b('description')">
        <UiIcon
          :name="IconName.COURIER"
          width="24"
          height="24"
          :class="b('icon')"
        />
        <p>{{ $t('checkout.expressDeliver') }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { UiIcon, IconName } from '@/shared/ui/icon';
import { useStyle } from '@/shared/lib/style';

const { b } = useStyle('checkout-delivery');
</script>

<style scoped lang="scss">
$block: 'checkout-delivery';

.#{$block} {
  display: none;

  @include small-desktop {
    order: 3;
    display: block;
    padding: 16px;
    border: 1px solid color(grey-whisper);
    border-radius: 4px;
  }

  &__content {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__description {
    @include fontSmall;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  &__icon {
    color: color(grey-dim);
  }
}

.#{$block}--theme--gz {
  .#{$block} {
  }
}

.#{$block}--theme--366 {
  .#{$block} {
  }
}
</style>
