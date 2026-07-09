<template>
  <catalogTemplatePageItem
    :is-disabled-save-button="!isValidForm"
    :is-loading="isLoading"
    :is-create-page="!isEdit"
    @save="touchForm"
    @cancel="cancelClicked"
  >
    <formInput
      v-model:value="form.codeInPim"
      :class="b('form-row')"
      :placeholder="$t('page.anatomical-therapeutic-group-item.textPlaceholder')"
      tooltip-text="1"
      :label="$t('page.anatomical-therapeutic-group.pimCode')"
      :error-message="errorMessages['codeInPim']"
      :rules="rules['codeInPim']"
      @blur="validationTouch('codeInPim')"
    />

    <formInput
      v-model:value="form.athCode"
      :class="b('form-row')"
      tooltip-text="1"
      :label="$t('page.anatomical-therapeutic-group.athCode')"
      :placeholder="$t('page.anatomical-therapeutic-group-item.textPlaceholder')"
      :error-message="errorMessages['athCode']"
      @blur="validationTouch('athCode')"
    />

    <formInput
      v-model:value="form.athName"
      :class="b('form-row')"
      tooltip-text="1"
      :label="$t('page.anatomical-therapeutic-group.athName')"
      :placeholder="$t('page.anatomical-therapeutic-group-item.textPlaceholder')"
      :error-message="errorMessages['athName']"
      @blur="validationTouch('athName')"
    />

    <div :class="b('form-row')">
      <div v-if="!parentName" :class="b('add-tree-row')">
        <formLabel :label="$t('page.i13n-basestores.parentStore')" tooltip-text="1" />
        <formButton :view="FormButtonViews.secondary" @click="isOpenParentModal = true">
          {{ $t('page.anatomical-therapeutic-group-item.addGroup') }}
        </formButton>
      </div>

      <div v-else>
        <formInput
          :label="$t('page.i13n-basestores.parentStore')"
          :value="parentName"
          :can-clear="false"
          tooltip-text="1"
          readonly
        >
          <template #inner>
            <uiIcon
              :class="b('edit-icon')"
              name="pencil"
              :size="24"
              @click="isOpenParentModal = true"
            />
          </template>
        </formInput>
      </div>
    </div>

    <div :class="b('form-row')">
      <addProductsForm :button-gap="!parentName ? '102px' : '20px'" />
    </div>
  </catalogTemplatePageItem>

  <selectParentModal
    v-if="isOpenParentModal"
    v-model:visible="isOpenParentModal"
    :items="baseStoreItems"
    :selected-value="form.parentId"
    @select="onParentSelected"
  />
</template>

<script setup lang="ts">
import { computed, onMounted, ref, reactive } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { catalogTemplatePageItem } from '@/components/templates/template-page-item';
import { CREATE_MODE } from '@/router/model.ts';
import { formInput } from '@/components/form/input';
import { useStyle } from '@/utils/style.ts';
import { initVuelidate } from '@/utils/validations';
import { FormButtonViews } from '@/components/form/button/model.ts';
import { formLabel } from '@/components/form/label';
import { formButton } from '@/components/form/button';
import { uiIcon } from '@/components/ui/icon';
import api from '@/api';
import type { BaseStoreDto } from '@/api/generated/locale';
import { addProductsForm } from '@/pages/shared/add-products-form';
import { selectParentModal } from '@/pages/catalog/anatomical-therapeutic-group/item/select-parent-modal';

const { b } = useStyle('units-measurement');

const route = useRoute();
const router = useRouter();

const isLoading = ref(false);
const isOpenParentModal = ref(false);
const baseStoreItems = ref<Array<BaseStoreDto>>([]);

const form = reactive({
  codeInPim: '',
  athCode: '',
  athName: '',
  parentId: '',
});

const rules = {
  codeInPim: ['required'],
  athCode: ['required'],
  athName: ['required'],
};

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

const parentName = computed(() => {
  if (!form.parentId) {
    return '';
  }

  const item = baseStoreItems.value.find((item) => item.baseStoreId === form.parentId);

  return item ? item.name : form.parentId;
});

onMounted(async () => {
  isLoading.value = true;

  try {
    const { data } = await api.locale.baseStore.getBaseStores(1, 1000);

    baseStoreItems.value = (data.items || []) as Array<BaseStoreDto>;
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
  } finally {
    isLoading.value = false;
  }
});

function cancelClicked() {
  router.back();
}

function onParentSelected(parentId: string) {
  form.parentId = parentId;
}
</script>

<style scoped lang="scss">
.units-measurement {
  &__form-row {
    max-width: 640px;

    & + & {
      margin-top: 24px;
    }
  }

  &__add-tree-row {
    display: flex;
    flex-direction: row;
    align-items: center;
    grid-column-gap: 16px;
  }

  &__edit-icon {
    color: color(primary-blue);
    position: absolute;
    top: 50%;
    right: 12px;
    transform: translateY(-50%);
    transition: color 0.25s;

    @include hover {
      cursor: pointer;
      color: color(primary-black);
    }
  }
}
</style>
