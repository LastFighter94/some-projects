<template>
  <div :class="b()">
    <blockCoverLoader :visible="isLoading" />

    <div :class="b('table')">
      <div :class="b('row')">
        <div :class="b('title')">{{ $t('page.catalog-products-add.history.author')}}</div>
        <div :class="b('title')">{{ $t('page.catalog-products-add.history.version')}}</div>
        <div :class="b('title')">{{ $t('page.catalog-products-add.history.date') }}</div>
        <div :class="b('title')">{{ $t('page.catalog-products-add.history.actions')}}</div>
      </div>

      <div
        :class="b('row')"
        v-for="item in history"
        :key="item.id"
      >
        <div :class="b('item')">{{ item.name }}</div>
        <div :class="b('item')">{{ item.version }}</div>
        <div :class="b('item')">{{ item.modifiedAt }}</div>
        <div :class="b('actions')">
          <formButton
            icon="eye"
            :view="FormButtonViews.secondary"
            :size="FormButtonSizes.small"
            @click="onClickView(item.id)"
          />

          <formButton
            :view="FormButtonViews.secondary"
            :size="FormButtonSizes.small"
            @click="onClickRecovery"
          >{{ $t('page.catalog-products-add.history.recovery')}}</formButton>
        </div>
      </div>
    </div>
  </div>

  <viewChanges
    v-if="isVisible"
    v-model:visible="isVisible"
    :id="selectedId"
  />
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import api from '@/api';
import { formButton } from '@/components/form/button';
import { FormButtonViews, FormButtonSizes } from '@/components/form/button/model';
import { ProductShortDto } from '@/api/generated/product';
import { useStyle } from '@/utils/style.ts';
import { blockCoverLoader } from '@/components/blocks/cover-loader';

const { b } = useStyle('history');

const route = useRoute();
const isLoading = ref(false);
const history = ref<ProductShortDto[]>([]);
const isVisible = ref(false);
const selectedId = ref('');

function onClickView(id: string) {
  isVisible.value = true;

  selectedId.value = id;
}

// TODO: добавить обработчик
function onClickRecovery() {
  // eslint-disable-next-line
  console.log('object');
}

onMounted(async () => {
  try {
    isLoading.value = true;

    const { data } = await api.product.product.findVersions(route.params.id as string);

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
.history {
  &__table {
    padding: 24px;
    background-color: color('white');
    box-shadow: 0px 0px 16px 0px rgba(0, 0, 0, 0.07);
    border-radius: 8px;
  }

  &__row {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr;
    gap: 16px;
    margin: 48px 0;
  }

  &__title {
    color: color('secondary-gray-4');
  }

  &__actions {
    display: grid;
    gap: 8px;
    grid-template-columns: 44px auto;
  }
}
</style>
