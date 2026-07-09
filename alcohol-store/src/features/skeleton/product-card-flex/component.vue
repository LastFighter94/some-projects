<template>
  <div :class="b()">
    <div :class="b('image')">
      <UiSkeleton height="150px" :class="b('desktop')" />
      <UiSkeleton height="110px" :class="b('mobile')" />
      <UiSkeleton height="19px" margin-top="4px" />
    </div>
    <div :class="b('body')">
      <div :class="b('list')">
        <UiSkeleton max-width="480px" height="22px" />
        <UiSkeleton width="165px" height="22px" margin-top="20px" />
        <UiSkeleton width="210px" height="19px" />
        <UiSkeleton width="155px" height="19px" />
        <UiSkeleton width="90px" height="19px" />
        <UiSkeleton width="115px" height="19px" />
        <UiSkeleton width="225px" height="19px" />
      </div>
      <div :class="b('footer')">
        <UiSkeleton
          width="140px"
          height="16px"
          margin-top="12px"
          :class="[b('mobile'), b('available')]"
        />
        <UiSkeleton width="100px" height="29px" />
        <UiSkeleton height="44px" margin-top="12px" :class="b('button')" />
        <UiSkeleton
          max-width="165px"
          height="18px"
          margin-top="18px"
          :class="b('desktop')"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { UiSkeleton } from '~/shared/ui/skeleton';
import { useStyle } from '~/shared/lib/style.ts';

const { b } = useStyle('skeleton-product-card-flex');
</script>

<style scoped lang="scss">
$block: skeleton-product-card-flex;

.#{$block} {
  display: flex;
  padding: 10px 10px 10px 0;

  @include tablet {
    padding: 20px;
    margin-bottom: 20px;
  }

  &__image {
    flex-basis: 80px;
    flex-shrink: 0;

    @include tablet {
      flex-basis: 150px;
    }
  }

  &__body {
    display: flex;
    flex-direction: column;
    padding-left: 4px;
    width: 100%;

    @include tablet {
      flex-direction: row;
      padding-left: 0;
    }
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 4px;
    width: 100%;

    @include tablet {
      padding: 0 12px 0 24px;
    }
  }

  &__footer {
    min-width: 250px;
  }

  &__button {
    border-radius: 40px;
  }

  &__desktop {
    display: none;

    @include tablet {
      display: block;
    }
  }

  &__mobile {
    display: block;

    @include tablet {
      display: none;
    }
  }

  &__available {
    margin-bottom: 14px;
  }
}
</style>
