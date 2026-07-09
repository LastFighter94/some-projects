<template>
  <catalogTemplatePageItem
    :is-disabled-save-button="!isValidForm"
    :is-create-page="!isEdit"
    @save="onSave"
    @cancel="cancelClicked"
  >
    <formInput
      v-model:value="form.id"
      :class="b('item')"
      tooltip-text="1"
      disabled
      data-selenium-id="id"
      :label="$t('page.attribute-groups-item.id')"
      :placeholder="$t('page.attribute-groups-item.textPlaceholder')"
    />
    <formInput
      v-model:value="form.code"
      :class="b('item')"
      tooltip-text="1"
      :label="$t('page.attribute-groups-item.code')"
      :placeholder="$t('page.attribute-groups-item.textPlaceholder')"
      :error-message="errorMessages['code']"
      :rules="rules.code"
      data-selenium-id="code"
      @blur="validationTouch('code')"
    />
    <formInput
      v-model:value="form.name"
      :class="b('item')"
      tooltip-text="1"
      :label="$t('page.attribute-groups-item.name')"
      :placeholder="$t('page.attribute-groups-item.textPlaceholder')"
      :error-message="errorMessages['name']"
      :rules="rules.name"
      data-selenium-id="name"
      @blur="validationTouch('name')"
    />

    <div :class="b('form-row')">
      <addAttributesForm
        :values="selectedAttributes"
        :request-params="attributesRequestParams"
        @update:values="onUpdateSelectedAttributes"
      />
    </div>
  </catalogTemplatePageItem>

  <locationOfAttributes
    v-if="selectedAttributes.length"
    v-model:left-block="leftBlock"
    v-model:right-block="rightBlock"
  />
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import cloneDeep from 'lodash/cloneDeep';
import { catalogTemplatePageItem } from '@/components/templates/template-page-item';
import { translate } from '@/utils/i18n.ts';
import { CREATE_MODE } from '@/router/model.ts';
import { formInput } from '@/components/form/input';
import { useStyle } from '@/utils/style.ts';
import { initVuelidate } from '@/utils/validations';
import { addAttributesForm } from './add-attributes-form';
import { locationOfAttributes } from './location-of-attributes';
import { AttributeInfoDtoColumnEnum, AttributeInfoDto, AttributePageSearchRequest } from '@/api/generated/product';
import { AttributeItem } from './model';
import api from '@/api';
import { useStatusToastStore } from '@/features/base/status-toast';
import { productDefaultGroup } from '@/helpers/shared-data.ts';

const { b } = useStyle('attribute-groups-item');

const route = useRoute();
const router = useRouter();

const toastStore = useStatusToastStore();

const form = ref({
  id: '',
  name: '',
  code: '',
});

const leftBlock = ref<AttributeItem[]>([]);
const rightBlock = ref<AttributeItem[]>([]);

const selectedAttributes = computed(() => {
  return [...leftBlock.value, ...rightBlock.value];
});

const rules = {
  name: ['required'],
  code: ['required'],
};

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

const attributesRequestParams = computed<Partial<AttributePageSearchRequest>>(() => {
  if (route.params.id !== productDefaultGroup) {
    return {
      excludeDefaultGroup: true,
    };
  }

  return {};
});

function cancelClicked() {
  router.back();
}

async function onSave() {
  if (!touchForm()) {
    return;
  }

  let successToastText = translate('page.attribute-groups-item.toastCreated');
  let errorToastText = translate('page.attribute-groups-item.toastErrorCreated');

  try {
    const { id } = route.params;

    const attributeInfosDto = selectedAttributes.value.map((item) => {
      const items = item.column === AttributeInfoDtoColumnEnum.Right ? rightBlock.value : leftBlock.value;
      const index = items.findIndex((indexItem) => indexItem.id === item.id);

      return {
        attributeId: item.id,
        column: item.column || AttributeInfoDtoColumnEnum.Left,
        name: item.name,
        order: index,
      };
    });

    if (id !== CREATE_MODE) {
      successToastText = translate('page.attribute-groups-item.toastUpdated');
      errorToastText = translate('page.attribute-groups-item.toastErrorUpdated');

      await api.product.attributeGroup.updateAttributeGroup(id as string, {
        code: form.value.code,
        name: form.value.name,
        attributeInfosDto,
      });
    } else {
      await api.product.attributeGroup.createAttributeGroup({
        code: form.value.code,
        name: form.value.name,
        attributeInfosDto,
      });
    }

    toastStore.addToast({ title: successToastText });

    cancelClicked();
  } catch (error) {
    // eslint-disable-next-line
    console.error(error);

    toastStore.addToast({ title: errorToastText, isError: true });
  }
}

function onUpdateSelectedAttributes(values: AttributeItem[]) {
  const haveIds: {[key: string]: boolean} = {};

  // правый блок собираем
  const rightBlockData = rightBlock.value.reduce((acc, item) => {
    const hasAttribute = (values || []).find((attr) => attr.id === item.id);

    if (hasAttribute) {
      acc.push(item);
      haveIds[item.id] = true;
    }

    return acc;
  }, [] as Array<AttributeItem>);

  // левый блок собираем
  const leftBlockData = leftBlock.value.reduce((acc, item) => {
    const hasAttribute = (values || []).find((attr) => attr.id === item.id);

    if (hasAttribute) {
      acc.push(item);
      haveIds[item.id] = true;
    }

    return acc;
  }, [] as Array<AttributeItem>);

  // добавляем новые атрибуты которых еще не было
  (values || []).forEach((attr) => {
    if (!haveIds[attr.id]) {
      leftBlockData.push({
        ...attr,
        column: AttributeInfoDtoColumnEnum.Left,
      });
    }
  });

  leftBlock.value = cloneDeep(leftBlockData);
  rightBlock.value = cloneDeep(rightBlockData);
}

onMounted(async () => {
  const { id } = route.params;

  if (id !== CREATE_MODE) {
    const { data: { attributeInfosDto, ...formValue } } = await api.product.attributeGroup.getAttributeGroup(id as string);
    // @ts-ignore
    form.value = {
      ...formValue,
    };

    // @ts-ignore
    leftBlock.value = (attributeInfosDto || []).filter((item) => item.column !== AttributeInfoDtoColumnEnum.Right)?.map(attributeMapper);
    // @ts-ignore
    rightBlock.value = (attributeInfosDto || []).filter((item) => item.column === AttributeInfoDtoColumnEnum.Right)?.map(attributeMapper);
  }
});

function attributeMapper({ attributeId, column, name, order }: AttributeInfoDto) {
  return {
    id: attributeId,
    column,
    name,
    order,
  };
}
</script>

<style scoped lang="scss">
.attribute-groups-item {
  &__item {
    margin-bottom: 24px;
    max-width: 640px;
  }

  &__form-row {
    max-width: 640px;

    & + & {
      margin-top: 24px;
    }
  }
}
</style>
