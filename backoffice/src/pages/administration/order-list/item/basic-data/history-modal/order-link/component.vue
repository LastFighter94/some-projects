<template>
  <div
    :class="b()"
    @click="onClick"
  >
    {{ row.number }}
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useRouter } from 'vue-router';
import { OrderSearchDto } from '@/api/generated/oms';
import { useStyle } from '@/utils/style';
import { RouterNames } from '@/router/model';
import { OrderLinkEvents } from './model';

const { b } = useStyle('order-link');

const props = defineProps({
  row: {
    type: Object as PropType<OrderSearchDto>,
    default: null,
  },
});

const emit = defineEmits(Object.values(OrderLinkEvents));

const router = useRouter();

function onClick() {
  emit(OrderLinkEvents.updateRow, false);

  router.push({
    name: RouterNames.administrationOrderListItem,
    params: {
      id: props.row.id,
    },
  });
}
</script>

<style lang="scss" scoped>
.order-link {
  color: color('primary-blue');
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
}
</style>
