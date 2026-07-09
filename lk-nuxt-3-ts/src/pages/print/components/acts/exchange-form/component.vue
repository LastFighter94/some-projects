<template>
  <main>
    <ActCityInnData v-if="city" :city="city" :act="act" :ceo="ceo" />

    <slot name="clientData" />

    <p>подписали настоящий акт, согласно которому:</p>

    <p>
      2. Клиент <b>передаёт</b> имущество, <b>а</b> Арендодатель
      <b>принимает его</b> от Клиента:
    </p>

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

    <ActSignConfirmationTextInfoOne />

    <p>
      3. Арендодатель <b>передаёт</b> имущество, а Клиент его
      <b>принимает</b> (получает в замену):
    </p>

    <table>
      <tbody>
        <tr class="top-act-row">
          <td colspan="3">Комплектация</td>
        </tr>

        <tr>
          <td colspan="3">
            <ActEquipment :act="props.act" :equipment-type="2" />
          </td>
        </tr>

        <tr class="colored-act-row">
          <td colspan="3">Передаваемое имущество</td>
        </tr>

        <ActTransferredPropertyTableLogic
          v-if="gadgets"
          :gadgets="gadgets"
          :act="props.act"
        />

        <tr class="colored-act-row">
          <td colspan="3">Описание состояния</td>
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
      <span>3.1 Подписывая Акт, Клиент подтверждает, что: </span>
      <ul>
        <li>
          ознакомлен и согласен с Договором на использование сервиса &quot;Мой
          девайс&quot;/&quot;Крути колёса&quot;, размещенного на сайте
          moydevice.ru / krutikolesa.ru и в личном кабинете пользователя, и
          принимает его условия в полном объеме;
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
import { ActSignConfirmationTextInfoOne } from '~/pages/print/components/acts/sub-components/sing-confirmation-text-info-one';

const props = defineProps<{
  subscription: Subscription;
  client: PrintClientInfo;
  act: Act;
}>();

const { returnGadgets, city, descStateOneStr, gadgets, ceo, descStateTwoStr } =
  useActFunctional({
    act: toRef(props, 'act'),
  });

const { b } = useStyle('act-exchange-form');
</script>

<style scoped lang="scss">
$block: 'act-exchange-form';

.#{$block} {
}
</style>
