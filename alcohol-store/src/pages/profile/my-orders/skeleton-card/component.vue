<template>
  <div :class="b()">
    <div :class="b('top')">
      <div :class="b('top-left')">
        <div :class="b('info-section')">
          <UiSkeleton width="368px" height="26px" />
        </div>
        <UiSkeleton width="118px" height="27px" />
      </div>
      <div :class="b('top-right')">
        <UiSkeleton width="76px" height="28px" />
        <UiSkeleton width="67px" height="18px" />
      </div>
    </div>

    <div :class="b('center')">
      <div :class="b('center-top')">
        <div :class="b('center-address')">
          <UiSkeleton max-width="390px" height="22px" />
          <UiSkeleton width="118px" height="22px" margin-top="5px" />
        </div>
      </div>
    </div>

    <div :class="b('bottom')">
      <UiSkeleton height="44px" :class="b('button')" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { UiSkeleton } from '~/shared/ui/skeleton';

const { b } = useStyle('my-order-skeleton-card');
</script>

<style scoped lang="scss">
$block: 'my-order-skeleton-card';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px;
  border-radius: 16px;
  border: 1px solid color(low-grey);
  background-color: color(white);

  @include small-desktop {
    padding: 24px;
  }

  &__top {
    display: flex;
    flex-direction: column;

    @include small-desktop {
      flex-direction: row;
      justify-content: space-between;
    }
  }

  &__info-section {
    text-decoration: none;
    margin-bottom: 8px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__top-right {
    margin-top: 10px;
    display: flex;
    gap: 6px;

    @include small-desktop {
      margin-top: 0;
      flex-direction: column;
      align-items: flex-end;
      gap: 8px;
    }
  }

  &__center {
    margin-top: 16px;

    @include small-desktop {
      display: flex;
      justify-content: space-between;
    }
  }

  &__bottom {
    @include small-desktop {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
    }
  }

  &__button {
    border-radius: 40px;

    @include small-desktop {
      width: 163px;
    }
  }
}
</style>
