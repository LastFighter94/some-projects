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
          <td colspan="3">
            Описание состояния (видимые повреждения, комплектация)
          </td>
        </tr>

        <tr>
          <td colspan="3" class="description-row">
            <div>{{ act.comment }}</div>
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
          Арендодатель передал, а Клиент принял имущество, переданное Клиентом
          ранее на хранение. С момента передачи имущества Клиент отвечает за
          безопасность имущества на условиях, предусмотренных заключенным между
          сторонами договором;
        </li>
        <li>
          Ознакомлен и согласен с Договором на использование сервиса "Мой
          девайс"/"Крути колёса", размещенного на сайте moydevice.ru /
          krutikolesa.ru и в личном кабинете пользователя, и принимает его
          условия в полном объеме;
        </li>
        <li>
          Осмотрел и проверил работоспособность имущества, сверил наименование и
          серийные номера устройств;
        </li>
        <li>Не имеет претензий к состоянию имущества и оценочной стоимости;</li>
        <li>
          Имущество передано в исправном состоянии с инструкцией по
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

const props = defineProps<{
  subscription: Subscription;
  client: PrintClientInfo;
  act: Act;
}>();

const { gadgets, city } = useActFunctional({
  act: toRef(props, 'act'),
});

const { b } = useStyle('act-property-return-keep');
</script>

<style scoped lang="scss">
$block: 'act-property-return-keep';

.#{$block} {
}
</style>
