<template>
  <main>
    <div>
      <ActCityInnData v-if="city" :city="city" :act="act" />

      <slot name="clientData" />

      <table>
        <tbody>
          <tr class="top-act-row">
            <td colspan="3">Передаваемое имущество</td>
          </tr>

          <ActTransferredPropertyTableLogic
            v-if="gadgets"
            :gadgets="gadgets"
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

      <div>
        <span>Клиент предупреждается о том, что: </span>
        <ul>
          <li>
            в дальнейшем Арендодатель проведет техническую экспертизу имущества
            для (i) определения причин возникновения видимых повреждений и (ii)
            выявления скрытых повреждений. В случае выявления вины Клиента в
            повреждениях имущества Клиент несет ответственность в соответствии с
            Договором на использование сервисов &laquo;Мой девайс&raquo; или
            &laquo;Крути Колёса&raquo;, размещенным на сайте moydevice.ru /
            krutikolesa.ru и в личном кабинете Клиента.
          </li>
        </ul>

        <p>
          Настоящий акт направлен Клиенту по адресу электронной почты
          <span>{{ client?.email ?? '' }}</span>.
        </p>
      </div>
    </div>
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

const props = defineProps<{
  subscription: Subscription;
  client: PrintClientInfo;
  act: Act;
}>();

const { gadgets, city, descStateOneStr, descStateTwoStr } = useActFunctional({
  act: toRef(props, 'act'),
});

const { b } = useStyle('act-unilateral-return');
</script>

<style scoped lang="scss">
$block: 'act-unilateral-return';

.#{$block} {
}
</style>
