<template>
  <div :class="b()">
    <div :class="b('head')">
      <div :class="b('navigation')">
        <uiBreadcrumbs :items="breadcrumbs" />

        <div :class="b('title')">{{ pageTitle }}</div>
      </div>

      <div :class="b('actions')">
        <div :class="b('search')">
          <formInput
            icon="search"
            :placeholder="searchPlaceholder"
            data-selenium-id="search-input"
            v-model:value="localSearch"
            @update:value="emitUpdateSearch"
          />
        </div>

        <formButton
          icon="plus"
          :data-selenium-id="dataSeleniumId"
          @click="emitAdd"
        >
          {{ addButtonName }}
        </formButton>

        <formButton
          v-if="withDelete"
          icon="delete"
          :class="b('delete-btn')"
          :view="FormButtonViews.tertiary"
          :data-selenium-id="dataSeleniumId"
          @click="emitDelete"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, PropType, computed } from 'vue';
import { useRoute } from 'vue-router';
import { useStyle } from '@/utils/style.ts';
import { formInput } from '@/components/form/input';
import { formButton } from '@/components/form/button';
import { TemplatePageHeaderEvents } from './model';
import { translate } from '@/utils/i18n.ts';
import { uiBreadcrumbs } from '@/components/ui/breadcrumbs';
import { BreadcrumbItem } from '@/components/ui/breadcrumbs/model.ts';
import { FormButtonViews } from '@/components/form/button/model.ts';

const props = defineProps({
  /**
   * v-model:search
   */
  search: {
    type: String,
    default: undefined,
  },
  /**
   * placeholder
   */
  searchPlaceholder: {
    type: String,
    default: translate('page.administration-shared-template-page.search'),
  },
  /**
   * Хлебные крошки
   */
  breadcrumbs: {
    type: Array as PropType<Array<BreadcrumbItem>>,
    default: () => [],
  },
  /**
   * Наименование кнопки
   */
  addButtonName: {
    type: String,
    default: translate('page.administration-shared-template-page.add'),
  },
  /**
   * Атрибут для e2e тестов
   */
  dataSeleniumId: {
    type: String,
    default: '',
    required: false,
  },
  /**
   * Кнопка удаления
   */
  withDelete: {
    type: Boolean,
    default: false,
  },
});

const route = useRoute();

const localSearch = ref(props.search);

const pageTitle = computed(() => {
  if (!route.meta.title) {
    return '';
  }

  if (typeof route.meta.title === 'function') {
    return route.meta.title(route);
  }

  return route.meta.title || '';
});

function emitUpdateSearch(value: string) {
  emit(TemplatePageHeaderEvents.updateSearch, value);
}

function emitAdd() {
  emit(TemplatePageHeaderEvents.add);
}

function emitDelete() {
  emit(TemplatePageHeaderEvents.delete);
}

const emit = defineEmits(Object.values(TemplatePageHeaderEvents));
const { b } = useStyle('administration-page-header');
</script>

<style scoped lang="scss">
.administration-page-header {
  &__head {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    grid-column-gap: 18px;
  }

  &__title {
    @include fontBold24;
  }

  &__actions {
    display: flex;
    justify-content: flex-end;
    grid-column-gap: 12px;
  }

  &__search {
    display: flex;
    flex: 1;
    flex-direction: row;
    grid-column-gap: 12px;

    & > :deep(div) {
      display: flex;
      flex: 1;
      width: 332px;
    }
  }

  &__delete-btn {
    opacity: 0.5;

    @include hover {
      opacity: 1;
    }
  }
}
</style>
