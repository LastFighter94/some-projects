<template>
  <div :class="b()">
    <uiTabs
      :class="b('tabs')"
      v-model:value="activeTab"
      :tabs="viewTabs"
      @update:value="onClickTab"
    />

    <orderSettingsNumber
      v-if="activeTab === TabItemEnum.Number"
    />

    <orderSettingsAntifraud
      v-if="activeTab === TabItemEnum.Antifraud"
    />

    <!-- <OrderType
      :title="$t('page.order-settings.numberTitle')"
      :description="$t('page.order-settings.numberDescription')"
      :path="RouterNames.administrationOrderSettingsNumberItem"
      :items="numberItems"
      :is-loading="isLoadingNumbers"
      :class="b('item')"
      @delete="onClickDeleteNumber"
    >
      <template #name="{ item }">
        {{ item.locale?.baseStoreId }} - {{ item.method }}
      </template>
    </OrderType> -->

    <OrderType
      v-if="activeTab === TabItemEnum.Extension"
      :title="$t('page.order-settings.extensionTitle')"
      :description="$t('page.order-settings.extensionDescription')"
      :path="RouterNames.administrationOrderSettingsExtensionItem"
      :items="extensionItems"
      :is-loading="isLoadingExtensions"
      :class="b('item')"
      @delete="$event => onClickDelete({
        type: 'extension',
        payload: $event,
        title: 'Удалить настройку срока продления заказа?',
      })"
    >
      <template #name="{ item }">
        {{ item.locale?.baseStoreId }}
      </template>
    </OrderType>

    <OrderType
      v-if="activeTab === TabItemEnum.Cancel"
      :title="$t('page.order-settings.cancelTitle')"
      :description="$t('page.order-settings.cancelDescription')"
      :path="RouterNames.administrationOrderSettingsCancelItem"
      :items="cancelItems"
      :is-loading="isLoadingCancel"
      @delete="$event => onClickDelete({
        type: 'cancel',
        payload: $event,
        title: 'Удалить настройку причины отмены заказа?',
      })"
    >
      <template #name="{ item }">
        {{ item.name }}
      </template>
    </OrderType>

    <modalDialog
      v-model:visible="isDeleteModalVisible"
      max-width="540px"
    >
      <div :class="b('modal')">
        <div :class="b('modal-title')">{{ deleteData.title }}</div>

        <div :class="b('modal-actions')">
          <formButton
            :view="FormButtonViews.tertiary"
            @click="isDeleteModalVisible = false"
          >Отменить</formButton>

          <formButton
            :color="FormButtonColors.red"
            @click="onClickConfirmDelete"
          >Удалить</formButton>
        </div>
      </div>
    </modalDialog>
  </div>
</template>

<script setup lang="ts">
import { onBeforeMount, onMounted, ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { uiBreadcrumbs } from '@/components/ui/breadcrumbs';
import { useStyle } from '@/utils/style.ts';
import { translate } from '@/utils/i18n.ts';
import { RouterNames } from '@/router/model.ts';
import { OrderType } from './order-type';
import api from '@/api';
import { ExtensionDto, CancelReasonDto } from '@/api/generated/oms';
import { FormButtonViews, FormButtonColors } from '@/components/form/button/model';
import { TabItem } from '@/components/ui/tabs/model';
import { uiTabs } from '@/components/ui/tabs';
import { TabItemEnum } from './model';
import { orderSettingsNumber } from './number';
import { orderSettingsAntifraud } from './antifraud';
import { modalDialog } from '@/components/modal/dialog';
import { formButton } from '@/components/form/button';

const { b } = useStyle('order-settings');

const activeTab = ref<TabItemEnum>(TabItemEnum.Number);
const isDeleteModalVisible = ref(false);
const deleteData = ref({
  type: '',
  payload: 0,
  title: '',
});

const extensionItems = ref<ExtensionDto[]>([]);
const isLoadingExtensions = ref(false);

const cancelItems = ref<CancelReasonDto[]>([]);
const isLoadingCancel = ref(false);

const router = useRouter();
const route = useRoute();

const viewTabs:TabItem[] = [
  {
    label: translate('page.order-settings.numberTitle'),
    value: TabItemEnum.Number,
  },
  {
    label: translate('page.order-settings.extensionTitle'),
    value: TabItemEnum.Extension,
  },
  {
    label: translate('page.order-settings.cancelTitle'),
    value: TabItemEnum.Cancel,
  },
  {
    label: translate('page.order-settings.antifraudTitle'),
    value: TabItemEnum.Antifraud,
  },
];

async function fetchExtensions() {
  try {
    isLoadingExtensions.value = true;

    const { data: items } = await api.administration.extension.findAll4();

    extensionItems.value = items;
  } catch (error) {
    // TODO: обработать логирование ошибки
    // eslint-disable-next-line
    console.log(error);
  } finally {
    isLoadingExtensions.value = false;
  }
}

async function fetchCancels() {
  try {
    isLoadingCancel.value = true;

    const { data: items } = await api.administration.cancel.findAll5();

    cancelItems.value = items;
  } catch (error) {
    // TODO: обработать логирование ошибки
    // eslint-disable-next-line
    console.log(error);
  } finally {
    isLoadingCancel.value = false;
  }
}

async function onClickDeleteCancels(id: number) {
  try {
    isLoadingCancel.value = true;

    await api.administration.cancel.delete4(id);

    fetchCancels();
  } catch (error) {
    // TODO: обработать логирование ошибки
    // eslint-disable-next-line
    console.log(error);
  } finally {
    isLoadingCancel.value = false;
  }
}

async function onClickDeleteExtensions(id: number) {
  try {
    isLoadingCancel.value = true;

    await api.administration.extension.delete3(id);

    fetchExtensions();
  } catch (error) {
    // TODO: обработать логирование ошибки
    // eslint-disable-next-line
    console.log(error);
  } finally {
    isLoadingCancel.value = false;
  }
}

function onClickDelete(payload: { type: string, payload: number, title: string }) {
  deleteData.value = payload;
  isDeleteModalVisible.value = true;
}

async function onClickConfirmDelete() {
  if (deleteData.value.type === 'extension') {
    await onClickDeleteExtensions(deleteData.value.payload);
  } else if (deleteData.value.type === 'cancel') {
    await onClickDeleteCancels(deleteData.value.payload);
  }

  isDeleteModalVisible.value = false;
}

function onClickTab(tab: TabItemEnum) {
  const { query } = route;

  router.push({
    query: {
      ...query,
      tab,
    },
  });
}

onBeforeMount(() => {
  const { tab } = route.query;

  if (tab) {
    activeTab.value = tab as TabItemEnum;
  }
});

onMounted(() => {
  fetchCancels();
  fetchExtensions();
});
</script>

<style scoped lang="scss">
.order-settings {
  &__breadcrumbs {
    margin-bottom: 24px;
  }

  &__item {
    margin-bottom: 24px;
  }

  &__tabs {
    margin-bottom: 20px;
  }

  &__modal {
    text-align: center;
    padding: 56px 8px;
  }

  &__modal-title {
    @include fontBold20;
    margin-bottom: 36px;
  }

  &__modal-actions {
    display: grid;
    grid-template-columns: 140px 140px;
    justify-content: center;
    gap: 32px;
  }
}
</style>
