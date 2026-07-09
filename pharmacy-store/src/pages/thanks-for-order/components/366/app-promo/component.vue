<template>
  <div :class="b()">
    <div :class="b('head')">
      <p :class="b('title')">{{ $t('thanksForOrder.thanksText') }}</p>
      <div :class="b('actions')">
        <img :class="b('qr-code')" :src="QrCode" alt="" loading="lazy" />
        <p :class="b('description')">
          {{ $t('thanksForOrder.qrText') }}
        </p>
        <FormButton
          :block="true"
          :class="b('install-app')"
          @click="goInstallApp"
        >
          <UiIcon :name="IconName.PHONE" width="24" height="24" />
          {{ $t('thanksForOrder.installApp') }}
        </FormButton>
      </div>
      <p :class="b('notification')">
        <span v-if="customer && customer.email">
          {{ $t('thanksForOrder.sendToEmail') }}
          <a :href="`mailto:${customer.email}`">{{ customer.email }}</a
          >.
        </span>
        <span>{{ $t('thanksForOrder.orderMessage') }}</span>
        <span v-if="customer && customerInfo">
          {{ $t('thanksForOrder.customer') }}:
          <br />
          <span>{{ customerInfo }}</span>
          <span v-if="customer.email">, {{ customer.email }}</span>
        </span>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType, computed } from 'vue';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { FormButton } from '@/shared/ui/form/button';
import { useStyle } from '@/shared/lib/style';
import { CheckoutOrderCustomer } from '@/entities/checkout';
import { formatPhoneNumber } from '@/shared/lib/formatter';
import QrCode from '@/public/footer/366/366-app-qr-footer.jpg';

const props = defineProps({
  customer: {
    type: Object as PropType<CheckoutOrderCustomer | null>,
    default: () => null,
  },
});

const customerInfo = computed<string>(() => {
  const info: string[] = [];

  if (props.customer) {
    if (
      props.customer.firstName ||
      props.customer.lastName ||
      props.customer.middleName
    ) {
      const personal: string[] = [];

      if (props.customer.lastName) personal.push(props.customer.lastName);
      if (props.customer.firstName) personal.push(props.customer.firstName);
      if (props.customer.middleName) personal.push(props.customer.middleName);

      info.push(personal.join(' '));
    } else if (props.customer.email) {
      info.push(props.customer.email);
    }

    if (props.customer.phone) {
      info.push(formatPhoneNumber(props.customer.phone));
    }
  }

  return info.join(', ');
});

function goInstallApp() {
  window.open(
    'https://redirect.appmetrica.yandex.com/serve/315686709146753071?utm_source=mobile&utm_medium=site&utm_campaign=lichny_kabinet',
  );
}

const { b } = useStyle('app-promo');
</script>

<style scoped lang="scss">
$block: 'app-promo';

.#{$block} {
  margin-top: 24px;
  margin-bottom: 32px;

  &__qr-code {
    width: 72px;
    height: 72px;
  }

  @include tablet {
    margin-top: 32px;
  }

  &__title {
    @include fontBoldH3;
    margin-bottom: 24px;

    @include tablet {
      @include fontH1;
      margin-bottom: 24px;
    }
  }

  &__actions {
    padding: 12px;
    background: #ecf4fa;
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    margin-bottom: 12px;

    @include tablet {
      flex-direction: row;
      background: color(white-light);
      gap: 24px;
      margin-bottom: 24px;
    }
  }

  &__description {
    @include fontCapture();
    text-align: center;

    @include tablet {
      text-align: start;
      max-width: 270px;
    }
  }

  &__notification {
    @include fontCapture();
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__install-app {
    display: flex;
    gap: 4px;

    @include tablet {
      display: none;
    }
  }

  &__qr-code {
    display: none;

    @include tablet {
      display: block;
    }
  }
}
</style>
