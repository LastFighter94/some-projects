<template>
  <div :class="b()">
    <div :class="b('title')">Адрес получения заказа</div>

    <div v-if="pharmacy.address" :class="b('pharmacy-address')">
      <div :class="b('gz-logo')">
        <UiIcon
          v-if="pharmacy.address.includes('36,6')"
          type="solid"
          :name="IconName.APP_366_LOGO"
          is-filled
          width="50"
          height="50"
        />
        <UiIcon
          v-else
          :name="IconName.GZ_CROSS"
          is-filled
          width="50"
          height="50"
        />
      </div>
      <div :class="b('address-title')">
        <p :class="b('name')">
          {{ pharmacy.address }}
        </p>
        <p v-if="pharmacy.city" :class="b('city')">{{ pharmacy.city }}</p>

        <div v-if="pharmacy.subway?.name" :class="b('subway')">
          <div
            :class="b('subway-dot')"
            :style="`background-color: #${pharmacy.subway.color}`"
          />
          <p :class="b('subway-name')">{{ pharmacy.subway.name }}</p>
        </div>
      </div>
    </div>

    <div :class="b('pharmacy-description')">
      <div v-if="shippingTime">
        <p :class="b('available')">
          Доступно в аптеке: <span>{{ shippingTime }}</span>
        </p>
      </div>
      <div v-if="pharmacy.schedule" :class="b('description')">
        <div :class="b('description-left', { schedule: true })">
          <div :class="b('aligned-center')">
            <UiIcon
              :name="IconName.CLOCK"
              width="24"
              height="24"
              :class="b('description-icon')"
            />
            <p>Время работы:</p>
          </div>

          <div :class="b('schedule-strokes')">
            <p
              v-for="schedule in formatCombinedSchedule(pharmacy.schedule)"
              :key="schedule"
            >
              {{ schedule }}
            </p>
          </div>
        </div>
      </div>
      <div v-if="pharmacy?.phone" :class="b('description')">
        <div :class="b('description-left')">
          <UiIcon
            :name="IconName.CALL"
            width="24"
            height="24"
            :class="b('description-icon')"
          />
          <p>Телефон:</p>
        </div>
        <p>{{ pharmacy.phone }}</p>
      </div>
      <div v-if="pharmacy.payment" :class="b('description')">
        <div :class="b('description-left')">
          <UiIcon
            :name="IconName.BOX"
            width="24"
            height="24"
            :class="b('description-icon')"
          />
          <p>Способ оплаты:</p>
        </div>
        <p>
          {{ pharmacy.payment }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue/dist/vue';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { useStyle } from '@/shared/lib/style';
import { ThanksForOrderPharmacy } from '@/pages/thanks-for-order/components/model';
import { formatCombinedSchedule } from '@/utils/formatCombinedSchedule';

defineProps({
  shippingTime: {
    type: String,
    default: '',
  },
  pharmacy: {
    type: Object as PropType<ThanksForOrderPharmacy>,
    required: true,
  },
});

const { b } = useStyle('order-address');
</script>

<style scoped lang="scss">
$block: 'order-address';

.#{$block} {
  width: 100%;
  &__title {
    margin-bottom: 20px;
    @include fontMedRegular;

    @include small-desktop {
      @include fontMedH3Little;
    }
  }

  &__pharmacy-address {
    display: flex;
    gap: 10px;
    margin-bottom: 15px;
    align-items: center;

    @include small-desktop {
      align-items: start;
    }
  }

  &__name {
    @include fontBoldRegular;
  }

  &__address-title {
    display: flex;
    flex-direction: column;

    @include small-desktop {
      gap: 5px;
    }
  }

  &__city {
    @include fontCapture();
  }

  &__pharmacy-description {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  &__description {
    display: flex;
    align-items: center;
    gap: 5px;
    color: color(grey-nobel);
    text-wrap: normal;
    @include fontCapture();

    @include small-desktop {
    }
  }

  &__description-left {
    display: flex;
    align-items: center;
    min-width: 140px;

    &--schedule {
      align-items: flex-start;
    }
  }

  &__schedule-strokes {
    margin-left: 22px;
  }

  &__description-icon {
    color: color(grey-nobel);
  }

  &__available {
    @include fontMedCapture;
    color: color(grey-nobel);
    margin-bottom: 5px;

    @include small-desktop {
      @include fontBoldRegular;
    }
  }

  &__subway {
    display: flex;
    gap: 4px;
    align-items: center;
  }

  &__subway-dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
  }

  &__subway-name {
    @include fontRegular15;
    line-height: 22px;
  }

  &__aligned-center {
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>
