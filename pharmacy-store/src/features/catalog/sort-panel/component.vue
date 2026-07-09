<template>
  <div :class="b(true)">
    <div :class="b('filter')">
      <button
        type="button"
        :class="b('filter-btn', { active: false })"
        @click="$emit('openFilter')"
      >
        <UiIcon
          :name="isGzTheme ? IconName.FILTER_GZ : IconName.FILTER_366"
          width="19"
          height="15"
          :class="b('filter-icon')"
        />
      </button>
    </div>
    <div :class="b('sort')">
      <span v-if="isGzTheme" :class="b('title')">
        {{ $t('catalog.sort.title') }}:
      </span>
      <ClientOnly>
        <FormSelect
          v-model:value="model"
          :options="optionsWithLocale"
          :size="FormSelectSize.small"
          :view="isGzTheme ? FormSelectView.clean : FormSelectView.primary"
          :dropdown-width="205"
          :round-border="!isGzTheme"
        />
      </ClientOnly>
    </div>
    <div v-if="isDefaultTheme" :class="b('price-text')">
      <span>{{ $t('noteAboutPrice') }}</span>
      <UiIcon :name="IconName.QUESTION_2" width="20" height="20" />
    </div>
    <div v-if="isGzTheme" :class="b('view')">
      <div
        v-for="icon in icons"
        :key="icon.viewType"
        :class="b('icon', { selected: view === icon.viewType })"
        @click="onChangeView(icon.viewType)"
      >
        <UiIcon :name="icon.iconName" width="19" height="19" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { useI18n } from 'vue-i18n';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { useStyle } from '@/shared/lib/style.ts';
import {
  FormSelect,
  FormSelectOption,
  FormSelectSize,
  FormSelectView,
} from '@/shared/ui/form/select';
import { ProductCardViewType } from './model.ts';

const { b } = useStyle('sort-panel');

const {
  public: { isGzTheme, isDefaultTheme },
} = useRuntimeConfig();
const { t } = useI18n();

const props = defineProps({
  options: {
    type: Array as PropType<FormSelectOption[]>,
    default: () => [],
  },
});

const view = defineModel('view', {
  type: String as PropType<ProductCardViewType>,
  validator: (val: ProductCardViewType) =>
    Object.values(ProductCardViewType).includes(val),
  default: ProductCardViewType.ROW,
});
defineEmits(['openFilter']);

const model = defineModel({
  type: String,
  default: '',
});

const optionsWithLocale = computed(() =>
  props.options.map((item) => ({ ...item, label: t(item.label) })),
);

const icons: { viewType: ProductCardViewType; iconName: IconName }[] = [
  { viewType: ProductCardViewType.ROW, iconName: IconName.ROW_CARD },
  { viewType: ProductCardViewType.GRID, iconName: IconName.GRID_CARD },
];

const onChangeView = (type: ProductCardViewType) => {
  view.value = type;
};
</script>

<style scoped lang="scss">
$block: 'sort-panel';

.#{$block} {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;

  &__filter {
    display: block;

    @include desktop {
      display: none;
    }
  }

  &__filter-btn {
    position: relative;
    display: flex;
    align-items: center;
    font-family: inherit;
    background-color: transparent;
    padding: 0;
    border: none;
    outline: none;
    cursor: pointer;

    &--active {
      &::after {
        content: '';
        width: 6px;
        height: 6px;
        margin: auto 0 auto 5px;
        background-color: color(lava);
        border-radius: 50%;
      }
    }

    @include desktop {
      display: none;
    }
  }

  &__filter-icon {
    margin-right: 11px;
  }

  &__sort {
    display: flex;
    align-items: center;
    gap: 8px;
    line-height: 1;
  }

  &__title {
    display: none;

    @include desktop {
      display: block;
    }
  }

  &__view {
    display: none;
    align-items: center;
    gap: 12px;

    @include desktop {
      display: flex;
    }
  }

  &__icon {
    padding: 3px;
    color: color(primary);
    cursor: pointer;
    transition: color 0.3s ease;

    @include hover {
      color: color(primary, 0.8);
    }

    &--selected {
      color: color(grey-nobel);
      cursor: default;

      @include hover {
        color: color(grey-nobel);
      }
    }
  }
}

.#{$block}--theme--366 {
  position: relative;
  padding: 8px 16px 12px;
  border-top: 1px solid color(grey-whisper);
  flex-flow: row wrap;

  @include desktop {
    padding: 0 0 16px;
    border-top: 0;
  }

  .#{$block} {
    &__filter-btn {
      @include fontCapture;
      color: color(mine-shaft);
    }

    &__price-text {
      @include fontCapture;
      display: flex;
      align-items: center;
      gap: 4px;
      padding-top: 10px;
      color: color(secondary);
      width: 100%;

      &::after {
        content: '';
        position: absolute;
        bottom: 43px;
        left: 0;
        width: 100%;
        height: 1px;
        background-color: color(grey-whisper);

        @include desktop {
          content: none;
        }
      }

      @include desktop {
        width: auto;
        padding-top: 0;
      }
    }
  }
}

.#{$block}--theme--gz {
  padding: 16px;
  border-top: 1px solid color(grey-whisper);
  flex-direction: row-reverse;

  @include desktop {
    padding: 24px;
    flex-direction: row;
  }

  .#{$block} {
    &__filter-btn {
      @include fontMedCapture;
      color: color(primary);
    }
  }
}
</style>
