<template>
  <table>
    <tbody>
      <tr class="top-act-row">
        <td colspan="2">Данные Клиента</td>
      </tr>

      <tr>
        <td colspan="2" />
      </tr>

      <tr>
        <td>ФИО</td>
        <td>
          {{ getFullName(client) }}
        </td>
      </tr>

      <tr>
        <td>Дата рождения</td>
        <td>
          {{ getLocalDate(client.birthdate ?? '') }}
        </td>
      </tr>

      <tr>
        <td>Документ, серия, номер</td>
        <td>
          {{ client.passport }}
        </td>
      </tr>

      <tr>
        <td>Адрес регистрации</td>
        <td>
          <div>{{ client.registrationAddress }}</div>
        </td>
      </tr>

      <tr>
        <td>Фактическое место проживания</td>
        <td>
          <div>{{ client.livingAddress }}</div>
        </td>
      </tr>

      <tr>
        <td>ID сделки</td>
        <td colspan="3">
          {{ client?.crmID }}
        </td>
      </tr>

      <tr>
        <td>Идентификатор личного кабинета</td>
        <td>
          {{ client.phone }}
        </td>
      </tr>

      <tr class="last-act-row">
        <td colspan="2" />
      </tr>
    </tbody>
  </table>
</template>

<script setup lang="ts">
import { getFullName, getLocalDate } from '~/shared/lib/glob-functions.ts';
import type {
  PrintClientInfo,
  Subscription,
} from '~/entities/subscription/model';
import { useStyle } from '~/shared/lib/style.ts';

defineProps<{
  client: PrintClientInfo;
  subscription: Subscription;
}>();

const { b } = useStyle('act-client-data');
</script>

<style scoped lang="scss">
$block: 'act-client-data';

.#{$block} {
}
</style>
