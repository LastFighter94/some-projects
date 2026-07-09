<template>
  <modalDialog
    max-width="640px"
    :title="item ? $t('page.i13n-basestores.editItem') : $t('page.i13n-basestores.newItem')"
    :loader-status="loaderStatus"
    v-model:visible="visibleDialog"
    @update:visible="emitVisibleDialog"
  >
    <div :class="b('form')">
      <formInput
        :label="$t('page.i13n-basestores.storeName')"
        :placeholder="$t('page.i13n-basestores.enterStoreName')"
        v-model:value="form.name"
        :error-message="errorMessages['name']"
        :rules="rules.name"
        @blur="validationTouch('name')"
      />

      <formInput
        :label="$t('page.i13n-basestores.storeCode')"
        :placeholder="$t('page.i13n-basestores.enterStoreCode')"
        v-model:value="form.baseStoreId"
        :error-message="errorMessages['baseStoreId']"
        :rules="rules.baseStoreId"
        :disabled="Boolean(item)"
        @blur="validationTouch('baseStoreId')"
      />

      <div>
        <div v-if="!parentName" :class="b('add-store')">
          <formLabel :label="$t('page.i13n-basestores.parentStore')" />
          <formButton :view="FormButtonViews.secondary" @click="isOpenParentModal = true">
            {{ $t('page.i13n-basestores.add') }}
          </formButton>
        </div>

        <div v-else>
          <formInput
            :label="$t('page.i13n-basestores.parentStore')"
            :value="parentName"
            :can-clear="false"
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

      <formSwitcher
        :label="$t('page.i13n-basestores.activity')"
        v-model:value="form.activity"
        @update:value="onActivityChanged"
      />
    </div>
    <template #footer>
      <div :class="b('footer')">
        <formButton
          :view="FormButtonViews.tertiary"
          :color="FormButtonColors.black"
          :gaps="FormButtonGaps.medium"
          @click="visibleDialog = false"
        >
          {{ $t('modal.confirm.cancel') }}
        </formButton>
        <formButton
          :disabled="!isValidForm"
          can-click-on-disabled
          :gaps="FormButtonGaps.medium"
          @click="saveItem"
        >
          {{ $t('modal.confirm.save') }}
        </formButton>
      </div>
    </template>
  </modalDialog>

  <i13nSelectParentModal
    v-if="isOpenParentModal"
    v-model:visible="isOpenParentModal"
    :items="baseStoreItems"
    :selected-value="form.parentId"
    :exclude-id="item ? item.baseStoreId : ''"
    @select="onParentSelected"
  />

  <modalConfirm
    v-model:visible="isOpenChangedActivityModal"
    :title="$t('modal.confirm.saveChanged')"
    :description="$t('page.i13n-basestores.activityChangedText')"
    :action-button-name="$t('modal.confirm.save')"
    @confirm="onConfirmChangedActivityModal"
  />
</template>

<script setup lang="ts">
import { computed, onMounted, PropType, reactive, ref, watch } from 'vue';
import pick from 'lodash/pick';
import { modalDialog } from '@/components/modal/dialog';
import { EditModalEvents } from '@/pages/i13n/countries/edit-modal/model.ts';
import { useStyle } from '@/utils/style.ts';
import { BlockLoaderStatuses } from '@/components/blocks/loader/model.ts';
import { formInput } from '@/components/form/input';
import { formSwitcher } from '@/components/form/switcher';
import { initVuelidate } from '@/utils/validations';
import { formButton } from '@/components/form/button';
import { FormButtonColors, FormButtonGaps, FormButtonViews } from '@/components/form/button/model.ts';
import type { BaseStoreDto } from '@/api/generated/locale';
import api from '@/api';
import { clearObject } from '@/helpers/object.ts';
import { formLabel } from '@/components/form/label';
import { i13nSelectParentModal } from '@/pages/i13n/basestores/edit-modal/select-parent-modal';
import { uiIcon } from '@/components/ui/icon';
import { modalConfirm } from '@/components/modal/confirm';

const emit = defineEmits(Object.values(EditModalEvents));

const props = defineProps({
  /**
   * v-model:visible
   */
  visible: {
    type: Boolean,
    default: false,
  },
  item: {
    type: Object as PropType<BaseStoreDto | null>,
    default: () => null,
  },
  initialParentId: {
    type: String,
    default: undefined,
  },
});

const { b } = useStyle('i13n-edit-modal');

const visibleDialog = ref(props.visible);
const loaderStatus = ref<BlockLoaderStatuses>(BlockLoaderStatuses.default);
const isOpenParentModal = ref(false);
const isOpenChangedActivityModal = ref(false);
const isActivityChanged = ref(false);

const iniForm = () => {
  const oldData = props.item || {};
  const initialData = {
    name: '',
    baseStoreId: '',
    parentId: props.initialParentId || '',
    activity: true,
  };

  return {
    ...initialData,
    ...pick(oldData, Object.keys(initialData)),
  };
};

const baseStoreItems = ref<Array<BaseStoreDto>>([]);

const form = reactive(iniForm());

const rules = {
  name: ['required'],
  baseStoreId: ['required'],
};

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);

const parentName = computed(() => {
  if (!form.parentId) {
    return '';
  }

  const item = baseStoreItems.value.find((item) => item.baseStoreId === form.parentId);

  return item ? item.name : form.parentId;
});

watch(() => props.visible, (visible: boolean) => {
  visibleDialog.value = visible;
});

onMounted(async () => {
  loaderStatus.value = BlockLoaderStatuses.loading;

  try {
    const { data } = await api.locale.baseStore.getBaseStores(1, 1000);

    baseStoreItems.value = (data.items || []) as Array<BaseStoreDto>;
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
  } finally {
    loaderStatus.value = BlockLoaderStatuses.default;
  }
});

function emitVisibleDialog(value: boolean) {
  emit(EditModalEvents.updateVisible, value);
}

function onParentSelected(parentId: string) {
  form.parentId = parentId;
}

function onActivityChanged() {
  if (props.item) {
    isActivityChanged.value = true;
  }
}

function onConfirmChangedActivityModal() {
  isOpenChangedActivityModal.value = false;
  saveRequest();
}

async function saveRequest() {
  loaderStatus.value = BlockLoaderStatuses.loading;

  try {
    let result = {};

    if (props.item) {
      const { data } = await api.locale.baseStore.updateBaseStore(form.baseStoreId, clearObject(form));
      result = data;
    } else {
      const { data } = await api.locale.baseStore.postBaseStore(clearObject(form));
      result = data;
    }

    loaderStatus.value = BlockLoaderStatuses.success;
    emit(EditModalEvents.saved, {
      ...props.item,
      ...result,
    });
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
    loaderStatus.value = BlockLoaderStatuses.default;
  }
}

async function saveItem() {
  if (!isValidForm.value) {
    touchForm();
    return;
  }

  // поменяли активность - надо показать окно подтверждения
  if (isActivityChanged.value) {
    isOpenChangedActivityModal.value = true;
    return;
  }

  saveRequest();
}
</script>

<style scoped lang="scss">
.i13n-edit-modal {
  display: block;

  &__footer {
    display: flex;
    justify-content: flex-end;
    grid-column-gap: 16px;
  }

  &__form {
    display: flex;
    flex-direction: column;
    grid-row-gap: 24px;
  }

  &__add-store {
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
