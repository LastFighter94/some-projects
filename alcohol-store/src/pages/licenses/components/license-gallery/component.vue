<template>
  <div :class="b()">
    <div
      v-for="(item, index) in licensesData"
      :key="item.id"
      :class="b('card')"
      @click="openModal(index)"
    >
      <div :class="b('image-block')">
        <div :class="b('icon-wrapper')">
          <SvgIcon :class="b('icon-expend')" name="expand" />
        </div>
        <img :src="item.image" :alt="item.title" :class="b('image')" />
      </div>

      <p :class="b('text')">{{ item.title }}</p>
    </div>

    <ModalDialog
      :key="`license-modal-${selectedIndex}`"
      v-model:show="isModalOpened"
      :view="ModalDialogViews.TERTIARY"
      max-width="960px"
      mobile-display-center
      button-circle
    >
      <template #content>
        <LicensesSlide :start-index="selectedIndex" :show="isModalOpened" />
      </template>
    </ModalDialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { licensesData } from '~/pages/licenses/components/license-gallery/model';
import { LicensesSlide } from '~/pages/licenses/components/slide';
import { ModalDialog, ModalDialogViews } from '~/shared/ui/modal/dialog';
import { SvgIcon } from '~/shared/ui/svg';
import { useStyle } from '~/shared/lib/style';

const isModalOpened = ref<boolean>(false);
const selectedIndex = ref<number>(0);

function openModal(idx: number) {
  selectedIndex.value = idx;
  isModalOpened.value = true;
}

const { b } = useStyle('licenses-gallery');
</script>

<style scoped lang="scss">
$block: 'licenses-gallery';
.#{$block} {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  width: 100%;

  @include tablet {
    grid-template-columns: repeat(2, 1fr);
  }

  @include over-desktop {
    grid-template-columns: repeat(3, 1fr);
    column-gap: 20px;
    row-gap: 32px;
  }

  &__card {
    display: flex;
    flex-direction: column;
    gap: 12px;
    cursor: pointer;

    &:nth-of-type(3) {
      @include tablet {
        width: 343px;
      }

      @include over-desktop {
        min-width: 670px;
      }

      .#{$block}__image {
        width: 100%;
      }
    }
  }

  &__image-block {
    position: relative;
    transition: filter 0.2s;

    @include hover {
      filter: brightness(80%);

      .#{$block}__icon-wrapper {
        display: flex;
      }
    }
  }

  &__image {
    width: 343px;
    height: auto;
    border-radius: 12px;
    object-fit: cover;

    @include small-desktop {
      width: 325px;
    }
  }

  &__text {
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 600;
    line-height: 140%;
    max-width: 343px;

    @include small-desktop {
      font-size: 18px;
    }

    @include over-desktop {
      max-width: unset;
    }
  }

  &__icon-wrapper {
    display: none;

    @include small-desktop {
      position: absolute;
      bottom: 24px;
      left: 24px;
      align-items: center;
      justify-content: center;
      width: 44px;
      height: 44px;
      background-color: color(ghost-lavender);
      border-radius: 32px;
    }
  }
}
</style>
