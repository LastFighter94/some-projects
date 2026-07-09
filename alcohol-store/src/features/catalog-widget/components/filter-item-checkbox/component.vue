<template>
  <section :class="b({ scroll: !showActions && displayLimit })">
    <UiSearch
      v-if="showFull && displayLimit"
      v-model="inputValue"
      :is-thin="true"
      :class="b('search-input')"
      placeholder="Быстрый поиск"
    />

    <div
      :class="
        b('list', {
          open: showFull && showActions,
          close: !showFull && showActions && displayLimit,
          scroll: !showActions,
        })
      "
    >
      <Checkbox
        v-for="(item, checkboxIndex) in filteredValues"
        :key="checkboxIndex"
        v-bind="item"
        @update-checkbox="updateCheckbox($event, checkboxIndex)"
      />
      <div v-if="notFoundValues" :class="b('not-found')">
        <p>Такой фильтр не найден.</p>
        <p>Попробуйте изменить запрос</p>
      </div>
    </div>

    <div
      v-if="showActions && (displayLimit || hasSelectedOption)"
      :class="b('actions')"
    >
      <button
        v-if="displayLimit"
        type="button"
        :class="b('btn', { 'watch-all': true })"
        @click="toggleShowFull()"
      >
        {{ actionBtnText }}
      </button>

      <button
        v-if="hasSelectedOption"
        type="button"
        :class="b('btn', { reset: true })"
        @click="clearCheckboxes()"
      >
        Сбросить
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import Checkbox from './components/checkbox/component.vue';
import { useStyle } from '~/shared/lib/style.ts';
import { type Attribute, FacetDtoTypeEnum } from '~/entities/catalog/model';
import { useCatalogWidgetStore } from '~/features/catalog-widget/store';
import { UiSearch } from '~/shared/ui/ui-input/search';
import type { FilterCheckboxUpdateEventParams } from './model.ts';

const { b } = useStyle('checkbox-section');

const router = useRouter();
const catalogWidgetStore = useCatalogWidgetStore();

const props = withDefaults(
  defineProps<Attribute & { attributeIndex: number; showActions?: boolean }>(),
  { showActions: true },
);
const emit = defineEmits<{
  (e: 'updateCheckbox', params: FilterCheckboxUpdateEventParams): void;
}>();

const inputValue = ref('');
const actionBtnText = computed<string>(() =>
  showFull.value ? 'Скрыть' : 'Смотреть все',
);

const displayLimit = computed<boolean>(
  () => props.values.length > catalogWidgetStore.checkboxDisplayLimit,
);
const showFull = ref<boolean>(props.showActions ? !displayLimit.value : true);

const hasSelectedOption = computed<boolean>(
  () => props.values.filter((v) => !!v.selected).length > 0,
);

const filteredValues = computed(() => {
  const search = inputValue.value.trim().toLowerCase();

  if (!search) return props.values;

  return props.values.filter(
    (val) => val.name?.toLowerCase().includes(search) || !!val.selected,
  );
});
const notFoundValues = computed(() => {
  const search = inputValue.value.trim().toLowerCase();

  if (!search) return false;

  return (
    props.values.filter((v) => v.name?.toLowerCase().includes(search))
      .length === 0
  );
});

function toggleShowFull() {
  showFull.value = !showFull.value;
}

function clearCheckboxes() {
  catalogWidgetStore.clearSelectedFacet(router, {
    type: FacetDtoTypeEnum.String,
    code: props.code,
    attributeIndex: props.attributeIndex,
  });
}

function updateCheckbox(
  { checked, name }: FilterCheckboxUpdateEventParams,
  valueIndex: number,
) {
  catalogWidgetStore.updateFacet(router, {
    type: FacetDtoTypeEnum.String,
    code: props.code,
    value: name,
    checked,
    index: {
      attribute: props.attributeIndex,
      value: valueIndex,
    },
  });
  emit('updateCheckbox', { checked, name });
}
</script>

<style scoped lang="scss">
$block: 'checkbox-section';

.#{$block} {
  &--scroll {
    height: 233px;
    overflow: hidden;
  }

  &__list {
    display: flex;
    flex-direction: column;
    row-gap: 12px;
    scrollbar-color: color(amethyst-purple) color(white);
    scrollbar-width: thin;
    overflow: auto;
  }

  &__list--open {
    max-height: 440px;
  }

  &__list--close {
    height: 180px;
    overflow: hidden;
  }

  &__list--scroll {
    height: calc(100% - 55px);
  }

  ::-webkit-scrollbar {
    width: 6px; /* ширина вертикального scrollbar */
    height: 6px; /* ширина горизонтального scrollbar */
  }

  ::-webkit-scrollbar-track {
    background: color(white);
  }

  ::-webkit-scrollbar-thumb {
    background: color(amethyst-purple);
    border-radius: 12px;
  }

  &__search-input {
    margin-bottom: 12px;
  }

  &__actions {
    display: flex;
    justify-content: space-between;
  }

  &__btn {
    font-family: 'Manrope', sans-serif;
    margin-top: 16px;
    border: 0;
    background-color: transparent;
    padding: 0;
    cursor: pointer;
    @include font(bodySemiBold);
  }

  &__btn--watch-all {
    color: color(amethyst-purple);
  }

  &__btn--reset {
    color: color(dark-grey);

    @include hover {
      color: color(amethyst-purple);
    }
  }

  &__not-found {
    color: color(graphite);

    @include font(bodyMed);
  }
}
</style>
