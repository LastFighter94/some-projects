<template>
  <q-card-section class="q-pt-none">
    <q-form class="q-gutter-y-md">
      <SelectFilterLogic
        v-model="objectIds"
        :all-options="objectList"
        :label="'Идентификаторы ПП объектов'"
        :style="'width: 600px;'"
        :mutatingArrayDirtyHack="true"
      />

      <small
        >Введите формулу, которая включает в себя только цифры из
        идентификаторов {{ modelValue.object_id }} и знаки +, -, *, /, (
        )</small
      >

      <q-input
        ref="formulaInput"
        class="q-mt-none"
        outlined
        color="accent"
        label="Формула"
        v-model="formula"
        @update:model-value="validateFormulaInput"
      />

      <div class="q-mt-md">
        <q-btn
          v-for="num in modelValue.object_id"
          :key="num"
          @click="appendNumber(num)"
          :label="`Добавить ${num}`"
          class="q-mr-sm"
          color="primary"
          size="sm"
        />
      </div>

      <div class="row justify-end q-mt-none">
        <q-icon name="info" color="accent" size="15px" />
        <small>пояснения</small>
        <q-tooltip
          anchor="top middle"
          self="center left"
          class="bg-tooltip text-white"
          style="font-size: 13px"
        >
          <p>
            вы можете применить действия арифметические действия "{{
              signsArr.join(',')
            }}"
          </p>
          <p>
            для всей формулы {{ formula }} целиком, а также выбрать делитель,
          </p>
          <p>множитель или самому ввести необходимую цифру.</p>
        </q-tooltip>
      </div>

      <template v-if="extraFormulaSign !== ''">
        <div v-if="extraFormulaSign === '/'" class="q-mt-md">
          <q-select
            v-model="extraFormulaNumber"
            :options="[10, 100, 1000, 10000, 100000]"
            option-label="label"
            option-value="value"
            label="Делитель"
            color="accent"
            emit-value
            map-options
            outlined
          />
        </div>

        <div v-if="extraFormulaSign !== '/'" class="q-mt-md">
          <q-input
            class="q-mt-none"
            outlined
            color="accent"
            :label="extraFormulaSign === '*' ? 'множитель' : 'оператор'"
            v-model="extraFormulaNumber"
          />
        </div>
      </template>

      <div class="q-mt-md" v-if="formula.length">
        <q-btn
          :label="sign"
          class="q-mr-sm"
          :color="extraFormulaSign === sign ? 'accent' : 'secondary'"
          size="sm"
          v-for="(sign, index) in signsArr"
          :key="index"
          @click="extraFormulaSign = sign"
        />
      </div>

      <div
        class="q-mt-md"
        v-if="
          extraFormulaSign !== '' &&
          extraFormulaNumber !== undefined &&
          String(extraFormulaNumber).length > 0
        "
      >
        <q-btn
          label="применить"
          class="q-mr-sm"
          color="secondary"
          size="sm"
          @click="makeExtraFormula"
        />
      </div>

      <q-select
        :model-value="modelValue.product"
        :options="productList"
        option-label="label"
        option-value="value"
        label="Продукт"
        color="accent"
        emit-value
        map-options
        outlined
        :rules="[(val) => !!val || 'Выберите продукт']"
        @update:model-value="(value) => handleInput('product', value)"
      />

      <div class="row justify-end q-mt-none">
        <q-icon name="info" color="accent" size="15px" />
        <small>пояснения</small>
        <q-tooltip
          anchor="top middle"
          self="center left"
          class="bg-tooltip text-white"
          style="font-size: 13px"
        >
          <p>
            0 → "Целое число" (пример: 42). 1, 2, 3 → "Округлить до N знаков"
          </p>
          <p>(пример: 42.3, 42.35). пустое - значит разрядность не будет</p>
          <p>применяться.</p>
        </q-tooltip>
      </div>
      <q-select
        :model-value="modelValue.precision"
        :options="precisionArr"
        option-label="label"
        option-value="value"
        label="Разрядность"
        color="accent"
        emit-value
        map-options
        outlined
        @update:model-value="(value) => handleInput('precision', value)"
      />

      <q-select
        :model-value="modelValue.investment_project_id"
        :options="investmentList"
        option-value="value"
        label="Инвестиционный проект"
        color="accent"
        emit-value
        map-options
        outlined
        :rules="[(val) => !!val || 'Выберите инвестиционный проект']"
        @update:model-value="
          (value) => handleInput('investment_project_id', value)
        "
        :disable="props.disable"
      />
    </q-form>
  </q-card-section>

  <q-card-actions :align="'right'">
    <q-btn flat label="Отмена" color="primary" v-close-popup />
    <q-btn
      :label="editState ? 'Редактировать' : 'Создать'"
      color="accent"
      @click="handleSubmit"
    />
  </q-card-actions>
</template>

<script setup lang="ts">
import { ppProductObjectRequestBody } from 'src/api/ppProductsObjects/models';
import { useStore } from 'stores/useStore';
import { nextTick, ref, watch, onMounted } from 'vue';
import { useNotify } from 'src/composables/useNotify';
import { useDictStore } from 'stores/dictsStore';
import { CheckboxesValue } from 'components/common/filter/models';
import type { ComponentPublicInstance } from 'vue';

const { notifyError } = useNotify();

const { mainStore } = useStore();

const emit = defineEmits(['handleSubmit', 'update:modelValue']);

const props = withDefaults(
  defineProps<{
    modelValue: ppProductObjectRequestBody;
    disable?: boolean;
    editState?: boolean;
  }>(),
  {
    disable: false,
    editState: false,
  },
);

const dictStore = useDictStore();
const formula = ref<string>('');
const productList = dictStore.ppProductParamDict.map((i) => i.name);
const objectList = ref<CheckboxesValue[]>([]);
const objectIds = ref<CheckboxesValue[]>([]);

objectList.value = dictStore.ppProductObjectDict.map((i) => ({
  label: `id: ${i.id}, ${i.name}`,
  value: String(i.id),
}));

const extraFormulaNumber = ref<number>();
const extraFormulaSign = ref<string>('');
const precisionArr = ['', 0, 1, 2, 3];
const signsArr = ['+', '-', '*', '/'];
const signsStoppers = ['(', ')'];
const allNecessarySigns = signsArr.concat(signsStoppers);

const validationErrObj = {
  0: 'два знака подряд', // +
  1: 'В формуле не хватает идентификаторов', // +
  2: 'В формуле отсутствуют нужные идентификаторы ПП объекта', // +
  3: 'нельзя ввести идентификатор два раза подряд', // +
  4: 'нельзя ввести идентификатор сразу после закрытой скобки', // +
  5: 'нельзя ввести идентификатор внутри другого идентификатора', // +
};

formula.value = props.modelValue.formula;

let inputEl: {
  setSelectionRange(arg0: number, arg1: number): unknown;
  selectionStart: never;
};

const formulaInput = ref<ComponentPublicInstance | null>(null);
// const lastInputChar = computed(() => formula.value.slice(-1));
const charAfterCursorBeforeInput = ref('');
const validCharsRegex = /^[0-9+\-*/()\s id]*$/;

const investmentList = mainStore.investmentList.map((i) => ({
  value: i.id,
  label: i.name,
}));

onMounted(async () => {
  props.modelValue.object_id.forEach((i) => {
    const x = objectList.value.find((objI) => objI.value === String(i));

    if (x) objectIds.value.push(x);
  });

  await nextTick();
  inputEl = formulaInput.value?.$el.querySelector('input');
});

const handleInput = (
  key: keyof ppProductObjectRequestBody,
  value: string | number | null | number[],
) => {
  emit('update:modelValue', {
    ...props.modelValue,
    [key]: value,
  });
};

function updateCursorContext() {
  if (!inputEl) return null;

  const cursorPos = inputEl.selectionStart;
  const text = formula.value;

  if (cursorPos < text.length) {
    charAfterCursorBeforeInput.value = text[cursorPos];
  } else if (text.length > 0) {
    charAfterCursorBeforeInput.value = text[text.length - 2];
  } else {
    charAfterCursorBeforeInput.value = '';
  }

  const charBeforeCursorBeforeInput: undefined | string = text[cursorPos - 2];
  const typedChar = text[cursorPos - 1] || '';

  return { cursorPos, text, charBeforeCursorBeforeInput, typedChar };
}

const validateFormulaInput = async () => {
  const errorCommon = `Разрешены только знаки ${allNecessarySigns.join(',')}`;
  await nextTick();

  const cursorData = updateCursorContext();
  if (!cursorData) return;

  const { cursorPos, text, charBeforeCursorBeforeInput, typedChar } =
    cursorData;

  if ([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].includes(+typedChar)) {
    formula.value = text.slice(0, cursorPos - 1) + text.slice(cursorPos);
    notifyError(null, errorCommon);
    return;
  }

  // если ввел знак
  if (allNecessarySigns.includes(typedChar)) {
    if (
      // нельзя вводить два одинаковых знака подряд
      [charBeforeCursorBeforeInput, charAfterCursorBeforeInput.value].includes(
        typedChar,
      ) ||
      // нельзя ввести два символа из signsArr подряд
      (signsArr.includes(typedChar) &&
        (signsArr.includes(charBeforeCursorBeforeInput) ||
          signsArr.includes(charAfterCursorBeforeInput.value)))
    ) {
      formula.value = text.slice(0, cursorPos - 1) + text.slice(cursorPos);
      notifyError(null, validationErrObj[0]);
    }

    return;
  }

  // Проверяем символ на валидность
  if (typedChar && !validCharsRegex.test(typedChar)) {
    // Удаляем невалидный символ
    formula.value = text.slice(0, cursorPos - 1) + text.slice(cursorPos);
    notifyError(null, errorCommon);
  }
};

const handleSubmit = () => {
  let error = false;
  let finalStr = formula.value;

  allNecessarySigns.forEach((i) => {
    finalStr = finalStr.replaceAll(i, ',');
  });

  const objectIdsFromFinalStrArr = finalStr
    .split(',')
    .filter((i) => i !== '')
    .filter((i) => i.includes('id'));

  if (objectIdsFromFinalStrArr.length < props.modelValue.object_id.length) {
    notifyError(null, validationErrObj[1]);
    error = true;
  }

  if (
    !objectIdsFromFinalStrArr.every((i: string) =>
      props.modelValue.object_id.includes(+i.replace('id', '')),
    )
  ) {
    notifyError(null, validationErrObj[2]);
    error = true;
  }

  if (!error) emit('handleSubmit');
};

function appendNumber(num: number) {
  const cursorData = updateCursorContext();
  if (!cursorData) return;

  const { cursorPos, text } = cursorData;

  formula.value = `${text.slice(0, cursorPos)}id${num.toString()}${text.slice(cursorPos)}`;
}

function makeExtraFormula() {
  formula.value = `(${formula.value})${extraFormulaSign.value}${extraFormulaNumber.value}`;
}

watch(
  () => props.modelValue.object_id,
  () => {
    formula.value = '';
  },
);

watch(
  () => formula.value,
  () => {
    handleInput('formula', formula.value);
  },
);

watch(
  () => objectIds.value,
  (nV) => {
    if (nV) {
      handleInput(
        'object_id',
        nV.map((i) => +i.value),
      );
    }
  },
);
</script>
