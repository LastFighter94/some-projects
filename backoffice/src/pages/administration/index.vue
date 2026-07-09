<template>
  <div :class="b()">
    <div :class="b('title')">{{ $t('page.administration.title') }}</div>

    <div :class="b('columns')">
      <div
        v-for="(column, index) in filteredColumns"
        :key="index"
        :class="b('column')"
      >
        <div
          v-for="item in column"
          :key="item.url"
          :class="b('item')"
        >
          <a
            :class="b('item-title')"
            @click="onClickLink(item.url)"
          >
            {{ item.title }}
          </a>

          <a
            v-for="child in item.childrens"
            :key="child.url"
            :class="b('child-title')"
            @click.stop="onClickLink(child.url)"
          >
            {{ child.title }}
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { computed } from 'vue';
import { useStyle } from '@/utils/style.ts';
import { columns } from './model';
import { useUserStore } from '@/store/user';
import { Roles } from '@/router/model.ts';

const { b } = useStyle('administration');

const router = useRouter();
const userStore = useUserStore();
const userRoleName = userStore.user?.roles ? userStore.user?.roles[0]?.name : '';

function onClickLink(link: string) {
  router.push({
    name: link,
  });
}

const filteredColumns = computed(() => {
  return columns.map((column) => {
    return column.filter((item) => {
      if (Array.isArray(item.roles)) {
        return item.roles.includes(userRoleName as Roles);
      }
      return false;
    });
  });
});
</script>

<style scoped lang="scss">
.administration {
  &__title {
    @include fontBold20;

    margin-bottom: 32px;
  }

  &__columns {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 16px;
    background-color: color('white');
    padding: 24px;
    border-radius: 12px;
  }

  &__item-title {
    @include fontBold20;

    display: block;
    color: color('primary-blue');
    cursor: pointer;
    margin-bottom: 12px;

    @include hover {
      color: color('tertiary-hover');
    }
  }

  &__child-title {
    @include fontSemi14;

    cursor: pointer;
    display: block;
    color: color('secondary-gray-4');

    &:last-child {
      margin-bottom: 32px;
    }

    @include hover {
      color: color('primary-blue');
    }
  }
}
</style>
