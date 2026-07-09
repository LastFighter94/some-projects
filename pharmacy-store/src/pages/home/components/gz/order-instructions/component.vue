<template>
  <UiContainer :with-paddings="false">
    <div :class="b()">
      <div :class="b('head')">
        <h2 :class="b('title')">Как оформить заказ</h2>
      </div>
      <div :class="b('instructions')">
        <div
          v-for="({ count, text }, index) in homeOrderInstructionsMockData"
          :key="index"
          :class="b('step')"
        >
          <div :class="b('content')">
            <div :class="b('count')">
              {{ count }}
            </div>
            <p :class="b('text')">{{ text }}</p>
          </div>
          <span :class="b('line-column')" />
        </div>
      </div>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { UiContainer } from '@/shared/ui/blocks/container';
import { homeOrderInstructionsMockData } from '@/pages/home/components/gz/order-instructions/model';
import { useStyle } from '@/shared/lib/style';

const { b } = useStyle('order-instructions');
</script>

<style scoped lang="scss">
$block: 'order-instructions';

.#{$block} {
  margin-top: 32px;
  padding: 24px 16px;
  background-color: #f2f5fa;

  @include small-desktop {
    margin-top: 44px;
    padding: 24px 24px 44px 24px;
  }

  @include desktop {
    padding: 28px 40px 56px 40px;
  }

  @include over-desktop {
    margin-top: 41px;
  }

  &__title {
    font-size: 24px;
    font-weight: 500;
    line-height: 28px;

    @include small-desktop {
      text-align: center;
      font-size: 28px;
      line-height: 36px;
    }
  }

  &__instructions {
    margin-top: 20px;

    @include small-desktop {
      margin-top: 24px;
      display: flex;
      gap: 12px;
    }

    @include desktop {
    }
  }

  &__step {
    display: flex;
    flex-direction: column;

    @include small-desktop {
      position: relative;
      width: 100%;

      &:not(:last-child):after {
        right: -6px;
        top: 23px;
        width: 100px;
        height: 1px;
        transform: translateX(50%);
        background-color: #00997b;
        content: '';
        position: absolute;
      }

      @include desktop {
        &:not(:last-child):after {
          width: 150px;
        }
      }

      @include over-desktop {
        &:not(:last-child):after {
          width: 190px;
        }
      }
    }

    &:last-child .#{$block}__line-column {
      display: none;
    }
  }

  &__content {
    display: flex;
    align-items: center;
    gap: 16px;

    @include small-desktop {
      flex-direction: column;
      gap: 12px;
    }
  }

  &__count {
    height: 38px;
    min-width: 38px;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 8px;
    background-color: color(primary);
    font-size: 28px;
    font-weight: 500;
    line-height: 38px;
    color: #e0f6f2;

    @include small-desktop {
      width: 45px;
      height: 45px;
      font-size: 38px;
    }
  }

  &__text {
    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
    letter-spacing: 0.2px;

    @include small-desktop {
      text-align: center;
      max-width: 186px;
    }
  }

  &__line-column {
    margin-left: 20px;
    height: 16px;
    border-left: 1px solid color(primary);
    margin-top: 2px;
    margin-bottom: 2px;

    @include small-desktop {
      position: absolute;
      right: 10px;
      top: 0;
      width: 100px;
      height: 1px;
      background: color(primary);
      display: none;
    }
  }
}
</style>
