<template>
  <div :class="b('subscription-info')">
    <div :class="b('subscription-info--block')">
      <span v-if="title" :class="b('title')">{{ title }}</span>
      <div
        v-for="(row, index) in mainRows"
        :key="index"
        :class="b('subscription-info--block-row')"
      >
        <span>{{ row.key }}</span>

        <UiTag
          v-if="row.isTag"
          :color="row.isTag.color"
          :text="row.isTag.text"
        />

        <span v-else :class="b('sub-info-bold-text')">
          {{ row.value }}
        </span>
      </div>

      <template v-if="rowAfterHr">
        <div :class="b('hr')" />

        <div :class="b('subscription-info--block-row')">
          <span>{{ rowAfterHr.key }}</span>
          <span :class="b('sub-info-bold-text', { 'big-size': true })">
            {{ rowAfterHr.value }}
          </span>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { TagTypes } from '~/shared/ui/tag/model.ts';
import { UiTag } from '~/shared/ui/tag';

type TagData = {
  color: TagTypes;
  text: string;
};

type MainRow = {
  key: string;
  value: string | number;
  isTag?: TagData | null;
};

defineProps<{
  mainRows: MainRow[];
  rowAfterHr?: {
    key: string;
    value: string | number;
  };
  title?: string;
}>();

const { b } = useStyle('modal-content-subscription-info-sub-info');
</script>

<style scoped lang="scss">
$block: 'modal-content-subscription-info-sub-info';

.#{$block} {
  &__title {
    font-size: 20px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%; /* 24px */
    letter-spacing: -0.2px;
    color: color('base-color');
    margin-bottom: 8px;
  }

  &__subscription-info {
    display: flex;
    flex-direction: column;
    gap: 8px;

    &--block {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 16px;
      border-radius: 20px;
      background-color: color('bg-base');
    }

    &--block-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 14px;
      font-style: normal;
      font-weight: 400;
      line-height: 140%; /* 19.6px */
      letter-spacing: 0.12px;
      color: color('base-secondary');
    }
  }

  &__sub-info-bold-text {
    color: color('base-color');
    font-weight: 600;

    &--big-size {
      font-size: 20px;
    }
  }

  &__hr {
    background-color: color('bg-neutral-muted');
    height: 2px;
    width: 100%;
    margin: 12px 0;
  }
}
</style>
