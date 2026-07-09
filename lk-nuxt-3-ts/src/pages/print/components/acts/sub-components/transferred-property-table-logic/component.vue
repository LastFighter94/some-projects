<template>
  <tr>
    <td colspan="3" />
  </tr>

  <tr>
    <!-- Шапка -->
    <td>
      <span :class="b('desktop')">Серийный номер</span>
      <span :class="b('mobile')">С/Н</span>
    </td>
    <td>Модель</td>
    <td>Оценочная/выкупная стоимость</td>
  </tr>

  <!-- Данные гаджета -->
  <tr v-for="gadget in gadgets" :key="gadget.id">
    <!-- Серийный номер -->
    <td>
      <div :contenteditable="!act?.items?.[0]">{{ gadget.sn }}</div>
    </td>

    <!-- Модель -->
    <td>
      <template v-if="act?.items?.[0]">
        {{ gadget.model }}
      </template>
      <template v-else>
        {{ gadget.model }}
      </template>
    </td>

    <!-- Оценочная стоимость -->
    <td>
      <template v-if="act?.items?.[0]">
        {{ getPriceString(gadget.assessedValue, 'Р') }}
      </template>
      <template v-else>
        {{ getPriceString(gadget.assessedValue * (gadget.qnt ?? 1), 'Р') }}
      </template>
    </td>
  </tr>

  <tr>
    <td colspan="3" />
  </tr>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { getPriceString } from '~/shared/lib/glob-functions.ts';
import type { Act, GadgetActItem } from '~/entities/subscription/model';

defineProps<{
  gadgets: GadgetActItem[];
  act: Act;
}>();

const { b } = useStyle('top-gadget-row');
</script>

<style scoped lang="scss">
$block: 'top-gadget-row';

.#{$block} {
  &__desktop {
    display: none !important;

    @include desktop {
      display: block !important;
    }
  }

  &__mobile {
    display: flex !important;
    width: 100%;

    @include desktop {
      display: none !important;
    }
  }
}
</style>
