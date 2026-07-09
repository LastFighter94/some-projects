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

        <tr class="last-act-row">
          <td colspan="3" />
        </tr>
      </tbody>
    </table>

    <section>
      <p>
        1. Имущество, передаваемое в рамках настоящего Акта и Договора аренды
        имущества с правом выкупа № {{ subscription?.id }} от
        {{ actStartDate }} г., было выкуплено Арендатором и с момента подписания
        Акта переходит в его собственность.
      </p>
    </section>

    <section>
      <p>
        2. Настоящий Акт замены имущества является неотъемлемой частью Договора
        аренды &#8470; {{ subscription?.id }} от
        {{ actStartDate }}
      </p>
    </section>

    <div>
      <span>Подписывая Акт, Клиент подтверждает, что: </span>
      <ul>
        <li>
          описание состояния имущества составлено корректно в его присутствии;
        </li>
        <li>
          ознакомлен, что в дальнейшем Арендодатель проведет техническую
          экспертизу имущества для определения причин возникновения видимых
          повреждений и выявления скрытых повреждений. В случае выявления вины
          Клиента в повреждениях имущества Клиент несет ответственность в
          соответствии с Договором на использование сервиса на аренду имущества,
          размещенной на сайте moydevice.ru / krutikolesa.ru и в личном кабинете
          пользователя.
        </li>
        <li>
          имущество, передаваемое в рамках настоящего Акта и Договора аренды
          имущества с правом выкупа № {{ subscription?.id }} от
          {{ actStartDate }}, было выкуплено Арендатором и с момента подписания
          Акта переходит в его собственность.
        </li>
        <li>
          имущество передается в состоянии с учетом всех возможных повреждений и
          недочетов, выявленных или полученных в процессе его использования
          Арендатором
        </li>
        <li>
          настоящий Акт передачи имущества является неотъемлемой частью Договора
          аренды &#8470; {{ subscription?.id }} от
          {{ actStartDate }}
          г.
        </li>
      </ul>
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
import { dateFormat } from '~/shared/lib/glob-functions.ts';

const props = defineProps<{
  subscription: Subscription;
  client: PrintClientInfo;
  act: Act;
}>();

const { returnGadgets, city, descStateOneStr } = useActFunctional({
  act: toRef(props, 'act'),
});

const actStartDate = computed(() => {
  if (props.act?.clientSignedDate) {
    return dateFormat(props.act?.clientSignedDate);
  }
  return dateFormat(props.act?.docDate);
});

const { b } = useStyle('act-property-redeemed');
</script>

<style scoped lang="scss">
$block: 'act-property-redeemed';

.#{$block} {
}
</style>
