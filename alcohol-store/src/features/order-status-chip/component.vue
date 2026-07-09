<template>
  <div v-if="text" :class="b()" :style="customStyles">
    <SvgIcon
      v-if="isIconAllowed"
      :name="status.icon as keyof typeof SvgIcons"
    />
    {{ text }}
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import type { OrderStatus } from '~/entities/orders/model/server-model.ts';
import { SvgIcon } from '~/shared/ui/svg';
import { SvgIcons } from '~/shared/ui/svg/model.ts';
import { ChipStatuses } from '~/shared/ui/chip';

const props = defineProps<{ status: OrderStatus }>();

const isIconAllowed = computed(
  () =>
    !!props.status.icon && Object.keys(SvgIcons).includes(props.status.icon),
);

const text = computed(() => {
  let val = props.status.description;

  if (!val) {
    const statusKey = Object.keys(ChipStatuses).find(
      (v) => v === props.status.code,
    );

    if (statusKey) {
      val = ChipStatuses[statusKey as keyof typeof ChipStatuses];
    }
  }

  return val;
});

const customStyles = computed(() => {
  const { backgroundColor, fontColor } = props.status;
  const styles: Record<string, string> = {};

  if (backgroundColor) {
    styles['background-color'] = backgroundColor;
  }
  if (fontColor) {
    styles.color = fontColor;
  }

  return styles;
});

const { b } = useStyle('order-status-chip');
</script>

<style scoped lang="scss">
$block: 'order-status-chip';

.#{$block} {
  display: inline-block;
  padding: 4px 8px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 600;
  line-height: 130%;
  width: max-content;

  @include tablet {
    padding: 6px 10px;
  }
}
</style>
