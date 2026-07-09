<template>
  <li :class="b(true)" @click="emit('on-address-click')">
    <div
      :class="
        b('check-circle', {
          checked: selectedAddressIndex === index || address.active,
        })
      "
    >
      <UiIcon
        v-if="selectedAddressIndex === index || address.active"
        :class="b('check-icon')"
        :name="IconName.CHECK"
        width="15"
        height="15"
      />
    </div>
    <p :class="b('address')">{{ deliveryAddress }}</p>
    <UiIcon
      :class="b('delete-icon')"
      :name="IconName.BIN"
      width="24"
      height="24"
      @click.stop="deleteAddress(index)"
    />
  </li>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { useStyle } from '@/shared/lib/style';
import { useFavoriteStore } from '@/entities/favorite/store';
import { IDeliveryPoint } from '@/entities/favorite/model';

const props = defineProps({
  address: {
    type: Object as PropType<IDeliveryPoint>,
    default: null,
  },
  index: {
    type: Number,
    required: true,
  },
  selectedAddressIndex: {
    type: Number as PropType<number | null>,
    default: null,
  },
});

const deliveryAddress = computed(() => {
  return `${props.address.address}
     ${props.address.entrance ? `, под. ${props.address.entrance}` : ''}
      ${props.address.floor ? `, эт. ${props.address.floor}` : ''}
       ${props.address.apartment ? `, кв. ${props.address.apartment}` : ''}`;
});

function deleteAddress(index: number) {
  emit('on-delete', index);
}

const emit = defineEmits(['on-address-click', 'on-delete']);

const { b } = useStyle('delivery-type-deliver');
</script>

<style scoped lang="scss">
$block: delivery-type-deliver;

.#{$block} {
  position: relative;
  width: 100%;
  padding: 12px;
  display: flex;
  align-items: center;
  border-bottom: 1px solid color(grey-whisper);
  gap: 8px;
  cursor: pointer;

  &:last-child {
    border: none;
  }

  @include hover {
    background: color('grey-wild-sand');
  }

  &__check-circle {
    position: relative;
    width: 22px;
    height: 22px;
    border: 1px solid color(grey-dark-silver);
    display: flex;
    align-items: center;
    justify-content: center;
    color: color('white-light');
    border-radius: 50%;

    &--checked {
      background: color(primary);
    }
  }

  &__check-icon {
    margin: 1px 0 0 1px;
  }

  &__address {
    max-width: calc(100% - 78px);
  }

  &__delete-icon {
    position: absolute;
    top: 50%;
    right: 12px;
    transform: translateY(-50%);
    color: color('grey-dark-silver');

    @include hover {
      color: color('mine-shaft');
    }
  }
}
</style>
