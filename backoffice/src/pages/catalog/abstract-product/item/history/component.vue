<template>
  <div :class="b()">
    <blockCoverLoader :visible="isLoading" />

    <div
      v-if="!history?.length && !isLoading"
      :class="b('empty')"
    >
      Изменения отсутствуют.
    </div>

    <div v-else :class="b('table')">
      <div :class="b('columns')">
        <div v-for="item in columns" :key="item" :class="b('column')">
          {{ item }}
        </div>
      </div>

      <div
        v-for="(items, i) in mappedHistory"
        :key="`mappedHistory-${i}`"
        :class="b('table-row')"
      >
        <div
          v-for="item in items"
          :key="item.id"
        >
          {{ item }}
        </div>

        <div :class="b('actions')">
          <uiIcon
            name="eye"
            :class="b('icon')"
          />

          <formButton
            :view="FormButtonViews.secondary"
            :size="FormButtonSizes.small"
          >
            Восстановить документ
          </formButton>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import { useStyle } from '@/utils/style.ts';
import api from '@/api';
import { uiIcon } from '@/components/ui/icon';
import { formButton } from '@/components/form/button';
import { FormButtonViews, FormButtonSizes } from '@/components/form/button/model.ts';
import { CREATE_MODE } from '@/router/model.ts';
import { blockCoverLoader } from '@/components/blocks/cover-loader';

const { b } = useStyle('abstract-product-history');

const route = useRoute();

const isLoading = ref(false);
const history = ref([]);

const columns = [
  'Автор изменений',
  'Версия документа',
  'Дата и время изменений',
  'Действия',
];

const mappedHistory = computed(() => {
  return history.value.map((item: any) => {
    return [
      item.name,
      item.version,
      item.modifiedAt,
    ];
  });
});

onMounted(async () => {
  if (route.params.id === CREATE_MODE) {
    return;
  }

  try {
    isLoading.value = true;

    const { id } = route.params;

    const { data } = await api.product.abstractProduct.findVersions1(id as string);

    // @ts-ignore
    history.value = data.items;
  } catch (error) {
    // eslint-disable-next-line
    console.log(error);
  } finally {
    isLoading.value = false;
  }
});
</script>

<style scoped lang="scss">
.abstract-product-history {
  margin-top: 24px;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0px 0px 16px 0px rgba(0, 0, 0, 0.07);
  background-color: color('white');

  &__empty {
    @include fontSemi16;
  }

  &__columns {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
  }

  &__column {
    color: color('secondary-gray-4')
  }

  &__table-row {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    padding: 12px 0;
    margin-top: 24px;
  }

  &__actions {
    display: flex;
  }

  &__icon {
    cursor: pointer;
    color: color('primary-blue');
    margin-right: 8px;
    padding: 7px 12px;
    border: 1px solid color('primary-blue');
    border-radius: 8px;
  }
}
</style>
