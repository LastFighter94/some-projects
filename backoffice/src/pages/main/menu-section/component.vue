<template>
  <div :class='b()'>
    <div :class="b('group', { 'has-hover': true })">
      <div :class="b('group-icon')">
        <uiIcon
          v-if="menuItem.icon"
          :size="20"
          :name='menuItem.icon'
          :class="b('menu-icon')"
        />
      </div>
      <div :class="b('group-name')" @click="onItemClicked(menuItem)">
        {{ menuItem.name }}
      </div>
    </div>

    <div v-if="menuItem.items" :class="b('group-items')">
      <div :class="b('group-item')" v-for="subMenuItem in menuItem.items" :key="subMenuItem.id">
        <div
          :class="b('group-item-name')"
          @click="onItemClicked(subMenuItem)"
        >
          {{ subMenuItem.name }}
          <uiIcon
            v-if="subMenuItem.items && subMenuItem.items.length"
            :size="16"
            :class="b('fold-icon', { 'is-open': isGroupOpen(subMenuItem.name) })"
            name="chevron-right"
          />
        </div>

        <div v-if="subMenuItem.items" :class="b('fold-items', { 'is-open': isGroupOpen(subMenuItem.name) })">
          <div :class="b('fold-items-outer')">
            <div :class="b('fold-items-inner')">
              <div
                :class="b('fold-item')"
                v-for="subSubMenuItem in subMenuItem.items"
                :key="subSubMenuItem.id"
                @click="onItemClicked(subSubMenuItem)"
              >
                {{ subSubMenuItem.name }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, PropType } from 'vue';
import { useRouter } from 'vue-router';
import { uiIcon } from '@/components/ui/icon';
import { useStyle } from '@/utils/style';
import { MenuItem } from '@/components/layouts/default/components/menu/model';

defineProps({
  menuItem: {
    type: Object as PropType<MenuItem>,
    default: null,
  },
});

const router = useRouter();
const openGroupName = ref<string | null>(null);

function isGroupOpen(groupName: string) {
  return openGroupName.value === groupName;
}

function onItemClicked(item: MenuItem) {
  if (item.items && item.items.length) {
    toggleGroupOpen(item.name);
    return;
  }

  if (item.url) {
    router.push(item.url);
  }
}

function toggleGroupOpen(groupName: string) {
  openGroupName.value = openGroupName.value !== groupName
    ? groupName
    : null;
}

const { b } = useStyle('menu-section');
</script>

<style lang="scss" scoped>
.menu-section {
  background: white;
  border-radius: 16px;
  padding: 20px;

  &__group {
    display: grid;
    gap: 8px;
    align-items: center;
    grid-template-columns: 32px 1fr;
    color: color(primary-blue);

    &--has-hover {
      @include hover {
        cursor: pointer;
        color: color(tertiary-hover);
      }
    }
  }

  &__group-icon {
    width: 32px;
    height: 32px;
    border-radius: 32px;
    background: color(primary-blue, 0.1);
    display: grid;
    place-items: center;
  }

  &__group-name {
    @include fontSemi17;
  }

  &__group-item-name {
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 18px;
    display: grid;
    grid-template-columns: 1fr auto;

    @include hover {
      cursor: pointer;
      color: color(tertiary-hover);
    }
  }

  &__group-items {
    padding-top: 16px;
    display: grid;
    gap: 8px;
  }

  &__fold-icon {
    top: 1px;
    position: relative;
    transition: transform 0.25s;

    &--is-open {
      transform: rotate(-90deg);
    }
  }

  &__fold-items {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.25s ease-out;

    &--is-open {
      grid-template-rows: 1fr;
    }
  }

  &__fold-items-outer {
    overflow: hidden;
  }

  &__fold-items-inner {
    padding: 12px;
    border-radius: 8px;
    margin-top: 4px;
    background: color(primary-blue, 0.04);
    display: grid;
    gap: 8px;
  }

  &__fold-item {
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 14px;

    @include hover {
      cursor: pointer;
      color: color(tertiary-hover);
    }
  }

  &__menu-icon {
    color: color(primary-blue);
  }
}

</style>
