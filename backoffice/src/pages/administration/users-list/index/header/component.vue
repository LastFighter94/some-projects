<template>
  <div :class="b()">
    <div :class="b('actions')">
      <formSelect
        v-model:value="filter.filters.active"
        :placeholder="$t('page.users-list.activity')"
        :options="activityOptions"
        @update:value="onClickAccept"
      />
    </div>

    <div :class="b('actions')">
      <formInput
        v-model:value="filter.search"
        :placeholder="$t('page.users-list.searchByLogin')"
        :class="b('search')"
        @update:value="onClickAccept"
      />

      <formButton
        icon="plus"
        @click="emitAdd"
      >
        {{ $t('page.users-list.add') }}
      </formButton>

      <formButton
        :class="b('deactivate')"
        icon="delete"
        :disabled="!hasSelectedRows"
        :view="FormButtonViews.secondary"
        @click="emitDeactivate"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { cloneDeep } from 'lodash';
import { useStyle } from '@/utils/style.ts';
import { formButton } from '@/components/form/button';
import { FormButtonViews } from '@/components/form/button/model';
import { formInput } from '@/components/form/input';
import { formSelect } from '@/components/form/select';
import { HeaderEvents, Filter } from './model';
import { translate } from '@/utils/i18n';

const props = defineProps({
  /**
   * выбранные поля таблиц
   */
  hasSelectedRows: {
    type: Boolean,
    default: false,
  },

  value: {
    type: Object,
    default: () => {},
  },
});

const emit = defineEmits(Object.values(HeaderEvents));

const { b } = useStyle('header');

const filter = ref<Filter>({
  search: undefined,
  filters: {
    active: undefined,
  },
});

const activityOptions = [
  { label: translate('page.promotions.activityOn'), value: true },
  { label: translate('page.promotions.activityOff'), value: false },
];

function onClickAccept() {
  const filters = cloneDeep({
    ...props.value,
    ...filter.value,
  });

  emit(HeaderEvents.updateValue, filters);
}

function emitAdd() {
  emit(HeaderEvents.add);
}

function emitDeactivate() {
  emit(HeaderEvents.delete);
}
</script>

<style scoped lang="scss">
.header {
  display: flex;
  justify-content: space-between;

  &__actions {
    gap: 12px;
    display: flex;
  }

  &__filter-button {
    cursor: pointer;
    align-items: center;
    display: flex;
    padding: 8px;
    transition: .2s ease all;

    &--is-open {
      color: color('primary-blue');
      background: color('white');
      border-radius: 8px;
    }
  }

  &__search {
    width: 400px;
  }

  &__filters {
    margin-top: 24px;
    padding: 24px;
    border-radius: 12px;
    background-color: color('white');
    position: relative;
  }

  &__arrow {
    position: absolute;
    top: -10px;
    background-color: color('white');
    border-radius: 100px;
    padding: 4px;
    left: calc(50% - 10px);
    cursor: pointer;
  }

  &__accept {
    margin-right: 16px;
  }

  &__columns {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 24px 48px;
  }

  &__buttons {
    margin-top: 24px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-column-gap: 16px;
  }

  &__activity {
    display: flex;
    flex-direction: column;
    justify-content: space-around;
  }
}
</style>
