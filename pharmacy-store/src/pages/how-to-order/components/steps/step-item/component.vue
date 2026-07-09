<template>
  <div :class="b(true)">
    <div :class="b('content')">
      <img v-if="step.image" :src="step.image" alt="" :class="b('image')" />
      <p :class="b('description')">{{ step.description }}</p>

      <div v-if="step.details" :class="b('details')">
        <div
          v-for="(detail, index) in step.details"
          :key="index"
          :class="b('details-item')"
        >
          <img :src="detail.image" alt="" :class="b('details-img')" />
          <p :class="b('details-description')">{{ detail.text }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { OrderStep } from '@/pages/how-to-order/components/steps/model';
import { useStyle } from '@/shared/lib/style';

defineProps({
  step: {
    type: Object as PropType<OrderStep>,
    default: () => {},
  },
});

const { b } = useStyle('step-item');
</script>

<style scoped lang="scss">
$block: 'step-item';

.#{$block} {
  &__content {
    display: flex;
    flex-direction: column;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__description {
      order: 1;
    }

    &__image {
      order: 2;
      max-width: 350px;
      width: 100%;
      border: 1px solid color(primary);
    }

    &__details {
      order: 3;
      display: flex;
      flex-direction: column;
      gap: 24px;

      @include small-desktop {
        flex-direction: row;
      }
    }

    &__details-item {
      max-width: 350px;
    }

    &__details-img {
      max-width: 220px;
      width: 100%;
      margin-bottom: 20px;

      @include tablet {
        max-width: 350px;
      }
    }

    &__content {
      justify-content: space-between;
      height: 100%;
      gap: 20px;
      @include fontCapture();

      @include small-desktop {
        @include fontRegular;
      }
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__content {
      max-width: 357px;
      gap: 15px;
      @include fontCapture(19px);
    }

    &__image {
      max-width: 357px;
      width: 100%;
      border: 1px solid color(grey-silver);
      border-radius: 10px;
    }
  }
}
</style>
