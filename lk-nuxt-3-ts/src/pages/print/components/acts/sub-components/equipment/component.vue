<template>
  <table :class="b('table')">
    <tbody>
      <tr v-for="(itemsRow, index) in equipment" :key="index">
        <td :class="b('td')">
          <div v-if="itemsRow[0]?.id" :class="b('flex-center')">
            <input
              v-model="selectedEquipmentIds"
              :class="b('checkbox')"
              type="checkbox"
              :value="itemsRow[0]?.id"
              :disabled="true"
              :checked="selectedEquipmentIds.includes(itemsRow[0]?.id)"
            />
            <span>{{ itemsRow[0]?.name }}</span>
          </div>
        </td>

        <td :class="b('td')">
          <div v-if="itemsRow[1]?.id" :class="b('flex-center')">
            <input
              v-model="selectedEquipmentIds"
              :class="b('checkbox')"
              type="checkbox"
              :value="itemsRow[1]?.id"
              :disabled="true"
              :checked="selectedEquipmentIds.includes(itemsRow[1]?.id)"
            />
            <span>{{ itemsRow[1]?.name }}</span>
          </div>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useGlobalStore } from '~/entities/stores/globStore/store.ts';
import type { Act } from '~/entities/subscription/model';
import { useStyle } from '~/shared/lib/style.ts';

interface EquipmentItem {
  id: number;
  name: string;
}

const globalStore = useGlobalStore();

interface Props {
  act: Act;
  equipmentType: number;
}

const props = defineProps<Props>();

const selectedEquipmentIds = ref<number[]>([]);
const equipment = ref<EquipmentItem[][]>([]);

const fillEquipment = (arrIds: number[]) => {
  const arr = arrIds
    .map((i) =>
      globalStore.getCatalog?.actEquipments.find(
        (c: EquipmentItem) => c.id === i,
      ),
    )
    .filter(Boolean) as EquipmentItem[];

  const chunkSize = 2;
  const result: EquipmentItem[][] = [];

  for (let i = 0; i < arr.length; i += chunkSize) {
    result.push(arr.slice(i, i + chunkSize));
  }

  equipment.value = result;
};

onMounted(() => {
  if (props.equipmentType === 1) {
    props.act?.actEquipments?.forEach((i) =>
      selectedEquipmentIds.value.push(i.id),
    );
    fillEquipment([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  }
  if (props.equipmentType === 2) {
    props.act?.actEquipmentsClient?.forEach((i) =>
      selectedEquipmentIds.value.push(i.id),
    );
    fillEquipment([2, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  }
});

// equipmentType === 1 [
// 	['Зарядное устройство', 'Зеркала'],
// 	['Защитный замок', 'Сигнализация'],
// 	['Ключи от АКБ', 'Ключи от зажигания'],
// 	['Держатель для телефона', 'Задний багажник'],
// 	['ЗУ (доп.ЗУ)', 'Номерной знак'],
// 	['iot модуль', 'Другое'],
// ],
// equipmentType === 2 [
// 	['Сигнализация', 'Зеркала'],
// 	['Задний багажник', 'Ключи от зажигания'],
// 	['Держатель для телефона', 'Ключи от АКБ'],
// 	['ЗУ (доп.ЗУ)', 'Номерной знак'],
// 	['iot модуль', 'Другое'],
// ]
const { b } = useStyle('act-equipment-logic');
</script>

<style scoped lang="scss">
$block: 'act-equipment-logic';

.#{$block} {
  &__table {
    border-collapse: collapse;
    border-color: white;
    width: 100%;
    margin-bottom: 16px;
  }

  &__td {
    border: 0;
    padding: 4px;
  }

  &__flex-center {
    display: flex;
    align-items: center;
  }

  &__checkbox {
    width: 20px;
    height: 20px;
    margin-right: 4px;
  }
}
</style>
