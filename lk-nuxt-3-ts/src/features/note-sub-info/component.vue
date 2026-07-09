<template>
  <div
    :class="
      b('sub-info', {
        'need-payment-or-act': isAction,
        'debt-or-turn-back': isAlert || isAlertWithBlackText,
        'grey-alert': isGreyAlert,
        delivery: isDeliveryPoint || isDeliveryInfo,
        column: isDeliveryPoint || isDeliveryInfo,
        'with-red-border': !!withRedBorder,
        'usual-note': !!isUsualNote,
      })
    "
  >
    <!-- ACTION (1,5) -->
    <template v-if="isAction">
      <div :class="b('sub-info--svg-and-text-div')">
        <SvgIcon :name="icon ?? 'svgAct'" />
        {{ text }}
      </div>

      <div :class="b('btn-wrapper')">
        <UiButton
          v-if="buttonText"
          :color="BtnColors.Primary"
          :name="buttonText"
          @click="emit('emit-btn-action')"
        />
      </div>
    </template>

    <!-- ALERT (2,6) -->
    <!-- isAlertWithBlackText - в профиле вверху - если идет процесс удаления клиента -->
    <template v-else-if="isAlert || isAlertWithBlackText">
      <div :class="b('sub-info--svg-and-text-div')">
        <SvgIcon :name="'svgDanger'" :class="b('alert-color')" />
        <span :class="b(isAlertWithBlackText ? 'base-text' : 'red-text')">
          {{ text }}
        </span>
      </div>

      <div :class="b('btn-wrapper')">
        <UiButton
          v-if="buttonText"
          :color="BtnColors.Primary"
          :name="buttonText"
          @click="emit('emit-btn-action')"
        />
      </div>
    </template>

    <!-- DELIVERY POINT (3) -->
    <template v-else-if="isDeliveryPoint">
      <div v-if="metroName" :class="b('metro-tag')">
        <SvgIcon :name="'svgMetro'" :class="b('metro-icon--green')" />
        <span :class="b('bold-text')">{{ metroName }}</span>
      </div>

      <span :class="b('bold-text')">
        {{ address }}
      </span>

      <span :class="b('secondary-text')">
        {{ schedule }}
      </span>
    </template>

    <!-- DELIVERY INFO (4) -->
    <template v-else-if="isDeliveryInfo">
      <span :class="b('bold-text')">
        {{ text }}
      </span>

      <span :class="b('secondary-text')">
        {{ subText }}
      </span>
    </template>

    <!-- Other types - profile - edit personal data modal -->
    <template v-else-if="isGreyAlert">
      <div :class="b('sub-info--svg-and-text-div')">
        <SvgIcon :name="'svgDanger'" :class="b('grey-alert-svg')" />
        <span :class="b('base-text', { center: true })">
          {{ text }}
        </span>
      </div>

      <div :class="b('btn-wrapper')">
        <UiButton
          v-if="buttonText"
          :color="BtnColors.Primary"
          :name="buttonText"
          @click="emit('emit-btn-action')"
        />
      </div>
    </template>

    <!-- ACTION (1,5) -->
    <template v-else-if="isUsualNote">
      <div :class="b('sub-info--svg-and-text-div')">
        {{ text }}
      </div>

      <div :class="b('btn-wrapper')">
        <UiButton
          v-if="buttonText"
          :class="b('usual-note-btn-wrapper')"
          :color="BtnColors.Primary"
          :name="buttonText"
          @click="emit('emit-btn-action')"
        />
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useStyle } from '~/shared/lib/style.ts';
import { UiButton } from '~/shared/ui/button';
import { SvgIcon } from '~/shared/ui/svg';
import { BtnColors } from '~/shared/ui/button/model.ts';
import { SvgIcons } from '~/shared/ui/svg/model.ts';

const emit = defineEmits(['emit-btn-action']);

type SubInfoVariant =
  | 'alert-with-black-text'
  | 'alert'
  | 'action'
  | 'grey-alert'
  | 'deliveryInfo'
  | 'usualNote'
  | 'deliveryPoint';

interface Props {
  variant: SubInfoVariant;

  text?: string;
  subText?: string;
  withRedBorder?: boolean;

  buttonText?: string;
  icon?: keyof typeof SvgIcons;

  metroName?: string;
  address?: string;
  schedule?: string;
}

const props = defineProps<Props>();

const isAlertWithBlackText = computed(
  () => props.variant === 'alert-with-black-text',
);
const isAlert = computed(() => props.variant === 'alert');
const isAction = computed(() => props.variant === 'action');
const isGreyAlert = computed(() => props.variant === 'grey-alert');
const isDeliveryPoint = computed(() => props.variant === 'deliveryPoint');
const isDeliveryInfo = computed(() => props.variant === 'deliveryInfo');
const isUsualNote = computed(() => props.variant === 'usualNote');

const { b } = useStyle('note-sub-info');
</script>

<style scoped lang="scss">
$block: 'note-sub-info';

.#{$block} {
  &__sub-info {
    display: flex;
    justify-content: space-between;
    border-radius: 16px;
    padding: 8px;

    @include tablet {
      padding: 12px;
    }

    &--delivery {
    }
    &--need-payment-or-act {
    }
    &--debt-or-turn-back {
    }

    &--grey-alert {
      background-color: color('bg-neutral-subtle');
      flex-direction: column;
      gap: 8px;
      align-items: center;

      @include tablet {
        //flex-direction: row;
        gap: normal;
      }
    }

    &--delivery,
    &--need-payment-or-act {
      background-color: color('bg-neutral-subtle');
    }

    &--debt-or-turn-back {
      background-color: color('bg-accent-error-subtle-disabled');
    }

    &--with-red-border {
      border: 1px solid color('accent-error-disabled');
    }

    &--svg-and-text-div {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    &--column {
      flex-direction: column;
    }

    &--delivery {
      font-size: 12px;
      gap: 4px;
    }

    &--usual-note {
      background-color: color('white');
      border: 2px solid color('bg-neutral-subtle');
      display: flex;
      flex-direction: column;
      align-items: start;
      gap: 4px;

      @include desktop {
        flex-direction: row;
      }
    }
  }

  &__metro-tag {
    background-color: color('white');
    padding: 0 8px;
    border-radius: 10px;
    width: fit-content;
    display: flex;
    gap: 4px;
    align-items: center;
  }

  //
  // text styles
  //

  &__red-text,
  &__base-text {
    font-size: 12px;

    @include tablet {
      font-size: 14px;
    }
  }

  &__red-text {
    color: color('border-accent-error-default');
    font-weight: 500;
  }

  &__base-text {
    color: color('base-color');

    &--center {
      font-weight: 500;
      text-align: center;

      @include tablet {
        text-align: start;
      }
    }
  }

  &__bold-text {
    font-weight: 600;
  }

  &__secondary-text {
    color: color('base-secondary');
  }

  &__metro-icon {
    &--green {
      color: color('bg-green-metro');
    }
  }

  &__alert-color {
    color: color('border-accent-error-default');
  }

  &__grey-alert-svg {
    color: color('base-color');
    display: none;

    @include tablet {
      display: flex;
    }
  }

  &__btn-wrapper {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 0;

    > button {
      //width: fit-content;
      font-size: 12px;
      height: 36px;
      max-width: 100%;
      //white-space: nowrap;
    }
  }

  &__usual-note-btn-wrapper {
    width: fit-content;
  }
}
</style>
