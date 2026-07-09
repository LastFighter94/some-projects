<template>
  <div
    v-if="isAccessCardLevel && (isImportant || !importantProductId)"
    :class="[b({ selected: isImportant || selected }, true), b('hide-2s')]"
    @click="onToggle"
  >
    <UiIcon
      :class="b('icon')"
      :name="IconName.SUBTRACT"
      width="18"
      height="18"
    />

    <span v-if="isDefaultTheme" :class="b('text')">
      {{
        isImportant || selected
          ? $t('product.card.importantProduct')
          : $t('product.card.setImportantProduct')
      }}
    </span>
  </div>

  <ModalDialog
    ref="refModal"
    v-model:show="isModalShown"
    :is-fullscreen="{ mobile: true }"
    max-width="528px"
    @close="closeModal"
  >
    <template #header>
      <h2 :class="b('modal-title')">
        {{ $t('product.card.importantProduct') }}
      </h2>
    </template>

    <template #content>
      <p :class="b('modal-content-text')">
        {{ $t('product.card.aboutImportantProduct1') }}
        <span :class="b('bold-content')">{{
          $t('product.card.aboutImportantProductBold')
        }}</span>
      </p>
      <p :class="b('modal-content-text')">
        {{ $t('product.card.aboutImportantProduct2') }}
      </p>
      <p :class="b('modal-content-text')">
        {{ $t('product.card.aboutImportantProduct3') }}
      </p>
      <p :class="b('modal-content-text')">
        {{ $t('product.card.aboutImportantProduct4') }}
      </p>
      <p :class="b('modal-content-text')">
        {{ $t('product.card.aboutImportantProduct5') }}
      </p>

      <div v-if="!isImportant && !selected" :class="b('controls')">
        <FormButton :class="b('modal-button')" @click="saveImportantProduct">
          {{ $t('product.card.chooseProduct') }}
        </FormButton>
      </div>
    </template>
  </ModalDialog>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { productApi } from '@/entities/product';
import { ModalDialog } from '@/shared/ui/modal/dialog';
import { FormButton } from '@/shared/ui/form/button';
import { useUserStore } from '@/entities/user';

const props = defineProps({
  extId: {
    type: String,
    default: '',
  },
  importantProductId: {
    type: String,
    default: '',
  },
});

const isModalShown = ref(false);
const selected = ref(false);
const userStore = useUserStore();

const isImportant = computed(() => {
  if (props.importantProductId) {
    return props.importantProductId === props.extId;
  }
  return false;
});

const isAccessCardLevel = computed(() => {
  return !!(
    isDefaultTheme &&
    userStore?.data?.cardLevel &&
    Number(userStore?.data?.cardLevel) > 1
  );
});

const onToggle = () => {
  isModalShown.value = true;
};

const closeModal = () => {
  isModalShown.value = false;
};

const saveImportantProduct = () => {
  try {
    productApi.setImportantProduct(props.extId);

    selected.value = true;
  } finally {
    closeModal();
  }
};

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const { b } = useStyle('favorite-btn');
</script>

<style scoped lang="scss">
$block: 'favorite-btn';

.#{$block} {
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: color 0.3s ease;

  &--theme--366 {
    gap: 4px;

    .#{$block}__icon {
      margin: 4px;
      color: color(grey-dark-silver);
    }

    .#{$block}__text {
      @include fontCapture;
      color: color(grey-dim);
      display: none;

      @include small-desktop {
        display: block;
        white-space: nowrap;
      }
    }

    &:hover .#{$block}__icon,
    &:hover .#{$block}__text {
      color: color(secondary);
    }
  }

  &--selected {
    .#{$block}__icon,
    .#{$block}__text {
      color: color(secondary);
    }
  }

  &__modal-title {
    @include fontBoldH3;
    text-align: center;
    margin: 32px 0 22px 0;
  }

  &__modal-content-text {
    @include fontRegular;
    line-height: 24px;
    text-align: center;

    &:last-child {
      margin-bottom: 20px;
    }
  }

  &__bold-content {
    @include fontBoldRegular;
    line-height: 24px;
  }

  &__controls {
    width: 100%;
    margin: 20px 0;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  &__hide-2s {
    opacity: 0;
    pointer-events: none;
    animation: showAfter2s 0s linear forwards 2s;
  }
}

@keyframes showAfter2s {
  to {
    opacity: 1;
    pointer-events: auto;
  }
}
</style>
