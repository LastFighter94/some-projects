<template>
  <div v-if="data && data.groups.main.length" :class="b(true)">
    <div :class="b('row')">
      <span :class="b('row-description')">
        {{
          isDefaultTheme
            ? $t('product.detailedPage.article')
            : $t('product.detailedPage.productCode')
        }}:
        <div v-if="isDefaultTheme" :class="b('line')" />
      </span>
      <span :class="b('row-name')">{{ productArticle }}</span>
    </div>

    <div
      v-for="(attribute, i) in data.groups.main"
      :key="attribute.label + i"
      :class="b('row')"
    >
      <span :class="b('row-description')">
        {{
          ThemeAttrsLabels[theme as THEME][attribute.code] || attribute.label
        }}:
        <div v-if="isDefaultTheme" :class="b('line')" />
      </span>
      <NuxtLink
        v-if="attribute.link"
        :to="attribute.link"
        :class="b('row-name', { active: true })"
      >
        {{ attribute.value }}
      </NuxtLink>
      <span v-else :class="b('row-name')">
        {{
          attribute.code === ProductAttributeId.ON_PRESCRIPTION
            ? attribute.value === prescriptions.YES
              ? $t('product.attrs.onPrescription')
              : $t('product.attrs.withoutPrescription')
            : attribute.value
        }}
      </span>
    </div>
    <span v-if="isDefaultTheme" :class="b('additional-description')">
      Перед применением необходимо ознакомиться с инструкцией и
      проконсультироваться со специалистом
    </span>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { ProductIdPageAttribute, ThemeAttrsLabels } from '@/entities/product';
import {
  ProductAttributeId,
  prescriptions,
} from '@/entities/product/model/constants/constants';
import { THEME } from '@/shared/lib/theme';

const {
  public: { isDefaultTheme, theme },
} = useRuntimeConfig();

defineProps({
  data: {
    type: Object as PropType<ProductIdPageAttribute | null>,
    default: () => null,
  },
  productArticle: {
    type: String,
    default: '',
  },
});
const { b } = useStyle('product-main-info');
</script>

<style scoped lang="scss">
$block: product-main-info;

.#{$block} {
  display: flex;
  flex-direction: column;

  &__row {
    display: flex;
    align-items: flex-end;
    column-gap: 8px;
  }

  &__row-description {
    @include desktop {
      white-space: nowrap;
    }
  }

  &__row-name {
    word-break: break-word;
  }
}

.#{$block}--theme--gz {
  display: none;

  @include small-desktop {
    display: block;
    row-gap: 13px;
    padding-bottom: 16px;
    margin-bottom: 16px;
    border-bottom: 1px solid color(grey-whisper);
  }

  .#{$block} {
    &__row {
      display: inline-block;
      margin-top: 14px;
      width: 100%;

      &:first-child {
        margin-top: 0;
      }
    }

    &__row-description {
      @include fontRegular;
      line-height: 16px;
      color: color(mine-shaft);
      margin-right: 4px;
    }

    &__row-name {
      @include fontBoldRegular;
      line-height: normal;
      letter-spacing: 0.2px;
    }

    &__row-name--active {
      color: color(primary);
      text-decoration: none;
      transition: color 0.3s ease;

      &:hover {
        color: color(secondary);
      }
    }
  }
}

.#{$block}--theme--366 {
  padding: 8px 12px;
  margin-bottom: 20px;

  @include small-desktop {
    padding: 8px 0;
    row-gap: 8px;
  }

  .#{$block} {
    &__line {
      display: none;
      @include small-desktop {
        width: 100%;
        display: flex;
        align-items: center;
        height: 1px;
        border-bottom: 1px dotted black;
        margin-bottom: 6px;
      }
    }

    &__row {
      padding: 7px 0;
      border-bottom: 1px solid color(grey-whisper);

      @include small-tablet {
        column-gap: 16px;
      }
    }

    &__row-description {
      width: 50%;
      color: color(grey-dim);
      font-size: 16px;
      font-style: normal;
      font-weight: 400;
      line-height: 24px;
      display: flex;
      align-items: flex-end;
      column-gap: 8px;
    }

    &__additional-description {
      @include fontRegular15;
      line-height: 24px;
      color: color(grey-dim);
    }

    &__row-name {
      font-size: 16px;
      font-style: normal;
      line-height: 24px;
      width: 50%;
    }
    &__row-name--active {
      color: color(primary);
      font-weight: 700;
      text-decoration: underline;

      &:hover {
        text-decoration: none;
      }
    }
  }
}
</style>
