<template>
  <div :class="b('user-info')">
    <div :class="b('user-info-icon')">
      <SvgIcon :name="'svgUserIcon'" :width="'24px'" :height="'24px'" />
    </div>

    <div :class="b('user-info-content')">
      <p :class="b('user-name')">
        {{ getFullName(globalStore.getClient as UserInfo) }}
      </p>

      <p :class="b('user-phone')">
        {{ globalStore.getClient?.phone }}
      </p>
    </div>
  </div>

  <SvgIcon
    :name="'svgEdit'"
    :width="'24px'"
    :height="'24px'"
    @click="emit('edit-personal-data')"
  />
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { getFullName } from '~/shared/lib/glob-functions.ts';
import type { UserInfo } from '~/entities/user/model';
import { SvgIcon } from '~/shared/ui/svg';
import { useGlobalStore } from '~/entities/stores/globStore/store.ts';

const emit = defineEmits(['edit-personal-data']);

const globalStore = useGlobalStore();

const { b } = useStyle('note-sub-info');
</script>

<style scoped lang="scss">
$block: 'note-sub-info';

.#{$block} {
  &__user-info {
    display: flex;
    gap: 8px;
    align-items: center;

    &-icon {
      background-color: color('bg-base');
      border-radius: 50%;
      height: 44px;
      color: color('bg-grey-color');
      width: 44px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0; // чтобы не уменьшался при flex
      overflow: hidden; // чтобы svg не торчал
    }

    &-content {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
  }

  &__user-name {
    color: color('base-color');
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%; /* 19.6px */
    letter-spacing: 0.12px;
  }

  &__user-phone {
    color: color('base-secondary');
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 140%; /* 16.8px */
    letter-spacing: 0.1px;
  }
}
</style>
