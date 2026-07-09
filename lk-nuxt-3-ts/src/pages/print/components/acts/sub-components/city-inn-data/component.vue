<template>
  <div :class="b('header')">
    <span> г. {{ city.name }} </span>

    <span>
      {{ act?.signed ? formatUnixToDate(act.docDate) : getLocalDate(today) }}
    </span>
  </div>

  <span :class="b('footer')">
    {{ globalStore.getCatalog?.org.name ?? '' }} (ИНН: {{ city?.inn }})

    <template v-if="[1, 2, 8].includes(act.actType)">
      , далее - Арендодатель, передал, а Клиент принял указанное в акте
      имущество.
    </template>

    <template v-if="act.actType === 3">
      в лице Генерального директора <span> {{ ceo }} </span>, действующей на
      основании Устава, именуемое в дальнейшем &laquo;Арендодатель&raquo;, с
      другой стороны <b>Клиент:</b>
    </template>

    <template v-if="act.oneSided">
      , далее &mdash; Арендодатель, принял указанное в акте имущество. Клиент от
      проведения процедуры возврата отказался/уклонился/передал имущество с
      помощью третьего лица (нужное подчеркнуть).
    </template>

    <template v-if="act.actType === 4">
      , далее &mdash; Арендодатель, принял, а Клиент передал указанное в акте
      имущество на временное хранение.
    </template>

    <template v-if="act.actType === 5">
      , далее &mdash; Арендодатель, передал, а Клиент принял из хранения
      указанное в акте имущество.
    </template>
  </span>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { formatUnixToDate, getLocalDate } from '~/shared/lib/glob-functions.ts';
import type { Act } from '~/entities/subscription/model';
import { useStyle } from '~/shared/lib/style.ts';
import type { CityObj } from '~/entities/dictionary/model';
import { useGlobalStore } from '~/entities/stores/globStore/store.ts';

const today = ref(new Date());

defineProps<{
  city: CityObj;
  act: Act;
  ceo?: string;
}>();

const globalStore = useGlobalStore();

const { b } = useStyle('act-city-inn-data');
</script>

<style scoped lang="scss">
$block: 'act-city-inn-data';

.#{$block} {
  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 12px;
    margin-bottom: 8px;
  }

  &__footer {
    margin-bottom: 8px;
    display: block;
  }
}
</style>
