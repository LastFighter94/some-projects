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
          <td colspan="3">Описание состояния</td>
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

    <div>
      <span>Подписывая Акт, Клиент подтверждает, что: </span>
      <ul>
        <li>
          ознакомлен и согласен с Договором на использование сервиса &quot;Мой
          девайс&quot;/&quot;Крути колёса&quot;, размещенного на сайте
          moydevice.ru / krutikolesa.ru и в личном кабинете пользователя, и
          принимает его условия в полном объеме;
        </li>
        <li>
          ознакомлен и согласен с Соглашением о применении рекуррентных платежей
          "Мой девайс"/"Крути колёса", размещенного на сайте moydevice.ru /
          krutikolesa.ru и в личном кабинете пользователя, и принимает его
          условия в полном объеме;
        </li>
        <li>
          осмотрел и проверил работоспособность имущества, сверил наименование и
          серийные номера устройств;
        </li>
        <li>не имеет претензий к состоянию имущества и оценочной стоимости;</li>
        <li>
          имущество передано в исправном состоянии с инструкцией по
          эксплуатации;
        </li>
        <li
          v-if="[1023, 4792406, 1485889].includes(globalStore.getClient?.city!)"
        >
          имеет право управления ТС данной категории (М);
        </li>
        <!--            данную строчку выборочно отображать, 1023 Мск, 4792406 Спб - центр,-->
        <!--            1485889 Ижевск-->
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

const props = defineProps<{
  subscription: Subscription;
  client: PrintClientInfo;
  act: Act;
}>();

const { gadgets, city, globalStore, descStateOneStr } = useActFunctional({
  act: toRef(props, 'act'),
});

const { b } = useStyle('act-property-receipt');
</script>

<style scoped lang="scss">
$block: 'act-property-receipt';

.#{$block} {
}
</style>
