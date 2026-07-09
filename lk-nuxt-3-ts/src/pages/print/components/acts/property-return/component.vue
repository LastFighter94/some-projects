<template>
  <main>
    <ActCityInnData v-if="city" :city="city" :act="act" />

    <slot name="clientData" />

    <table>
      <tbody>
        <tr class="top-act-row">
          <td colspan="3">Передаваемое имущество</td>
        </tr>

        <ActTransferredPropertyTableLogic
          v-if="returnGadgets"
          :gadgets="returnGadgets"
          :act="props.act"
        />

        <tr class="colored-act-row">
          <td colspan="3">Комплектация</td>
        </tr>

        <tr>
          <td colspan="3">
            <ActEquipment :act="props.act" :equipment-type="1" />
          </td>
        </tr>

        <tr class="colored-act-row">
          <td colspan="3">
            Описание состояния (видимые повреждения, комплектация)
          </td>
        </tr>

        <tr>
          <td colspan="3" class="description-row">
            <div>{{ descStateOneStr }}</div>
          </td>
        </tr>

        <tr class="colored-act-row">
          <td colspan="3">Причина повреждений (со слов Клиента)</td>
        </tr>

        <tr>
          <td colspan="3" class="description-row">
            <div>{{ descStateTwoStr }}</div>
          </td>
        </tr>

        <tr class="last-act-row">
          <td colspan="3" />
        </tr>
      </tbody>
    </table>

    <ActSignConfirmationTextInfoOne />
  </main>
</template>

<script setup lang="ts">
import { toRef } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { useActFunctional } from '~/composables/useActFunctional';
import type {
  Act,
  PrintClientInfo,
  Subscription,
} from '~/entities/subscription/model';
import { ActCityInnData } from '~/pages/print/components/acts/sub-components/city-inn-data';
import { ActTransferredPropertyTableLogic } from '~/pages/print/components/acts/sub-components/transferred-property-table-logic';
import { ActEquipment } from '~/pages/print/components/acts/sub-components/equipment';
import { ActSignConfirmationTextInfoOne } from '~/pages/print/components/acts/sub-components/sing-confirmation-text-info-one';

const props = defineProps<{
  subscription: Subscription;
  client: PrintClientInfo;
  act: Act;
}>();

const { returnGadgets, city, descStateOneStr, descStateTwoStr } =
  useActFunctional({
    act: toRef(props, 'act'),
  });

const { b } = useStyle('act-property-return');
</script>

<style scoped lang="scss">
$block: 'act-property-return';

.#{$block} {
}
</style>
