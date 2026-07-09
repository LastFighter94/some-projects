<template>
  <div :class="b(true)">
    <p :class="b('title')">{{ $t('checkout.contacts') }}</p>
    <div :class="b('form')">
      <FormInput
        v-model:value="phone"
        :label="$t('checkout.phone')"
        :show-icon-clear="false"
        :is-flat-bottom="false"
        :is-flat-right="false"
        :default-font-size="true"
        label-color="#666666"
      />

      <FormInput
        v-model:value="userName"
        :show-icon-clear="false"
        :label="$t('checkout.name')"
        :is-flat-bottom="false"
        :is-flat-right="false"
        :default-font-size="true"
        label-color="#666666"
      />

      <FormInput
        v-model:value="userEmail"
        :label="$t('checkout.email')"
        type="email"
        :show-icon-clear="false"
        :is-flat-bottom="false"
        :is-flat-right="false"
        :default-font-size="true"
        label-color="#666666"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { FormInput } from '@/shared/ui/form/input';
import { useStyle } from '@/shared/lib/style';

const phone = ref('');
const userName = ref('');
const userEmail = ref('');

const { b } = useStyle('checkout-contacts');
</script>

<style scoped lang="scss">
$block: 'checkout-contacts';

.#{$block} {
  &__form {
    margin-top: 20px;
    display: flex;
    flex-direction: column;
    gap: 16px;

    @include tablet {
      flex-direction: row;
    }
  }

  &__order {
    display: none;

    @include small-desktop {
      margin: 48px 0;
      display: flex;
      flex-direction: column;
      gap: 12px;
      text-align: center;
      @include fontCapture();
    }
  }

  &__order-description {
    & span {
      color: color(primary);
      @include hover;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__title {
      @include fontH4;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__title {
      font-size: 20px;
      font-weight: 700;
      line-height: 28px;
    }
  }
}
</style>
