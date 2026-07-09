<template>
  <div :class="b()">
    <div :class="b('title')">{{ title }}</div>
    <div :class="b('container')">
      <div :class="b('row')">
        <div :class="b('description')">{{ description }}</div>
        <formButton
          :view="FormButtonViews.secondary"
          @click="onClickAdd"
        >{{ $t('page.order-settings.add')}}</formButton>
      </div>

      <div :class="b('items')">
        <uiLoader v-if="isLoading" :class="b('loader')" />

        <div v-if="!isLoading && !items.length" :class="b('empty')">{{ $t('page.order-settings.empty')}}</div>

        <template
          v-if="items.length && !isLoading"
        >
          <div
            :class="b('item')"
            v-for="(item, index) in items"
            :key="item.id"
          >
            <div :class="b('name')">
              {{ index + 1 }}. <slot name="name" :item="item" />
            </div>

            <uiIcon
              name="pencil"
              :class="b('icon')"
              @click="onClickEdit(item.id)"
            />
            <uiIcon
              name="delete"
              :class="b('icon')"
              @click="onClickDelete(item.id)"
            />
          </div>
        </template>
      </div>
    </div>
  </div>

</template>

<script setup lang="ts" generic="T extends Record<string, any>">
import { PropType } from 'vue';
import { useRouter } from 'vue-router';
import { formButton } from '@/components/form/button';
import { FormButtonViews } from '@/components/form/button/model';
import { uiIcon } from '@/components/ui/icon';
import { uiLoader } from '@/components/ui/loader';
import { useStyle } from '@/utils/style.ts';
import { CREATE_MODE } from '@/router/model.ts';
import { OrderTypeEvents } from './model';

const props = defineProps({
  title: {
    type: String,
    default: '',
  },

  description: {
    type: String,
    default: '',
  },

  path: {
    type: String,
    default: '',
  },

  items: {
    type: Array as PropType<Array<T>>,
    default: () => [],
  },

  isLoading: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(Object.values(OrderTypeEvents));

const { b } = useStyle('order-type');

const router = useRouter();

function onClickAdd() {
  router.push({
    name: props.path,
    params: {
      id: CREATE_MODE,
    },
  });
}

function onClickEdit(id: string) {
  router.push({
    name: props.path,
    params: {
      id,
    },
  });
}

function onClickDelete(id: string) {
  emit(OrderTypeEvents.delete, id);
}
</script>

<style scoped lang="scss">
.order-type {
  padding: 24px;
  background-color: color('white');
  box-shadow: 0px 0px 16px 0px rgba(0, 0, 0, 0.07);
  border-radius: 12px;

  &__container {
    width: 50%;
  }

  &__title {
    @include fontBold20;

    margin-bottom: 24px;
  }

  &__row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
  }

  &__description {
    @include font18;
  }

  &__empty {
    @include font16;

    color: color('secondary-gray-4')
  }

  &__item {
    display: grid;
    grid-template-columns: 1fr 36px 36px;
    padding: 10px 0;
    align-items: center;
  }

  &__icon {
    color: color('primary-blue');
    cursor: pointer;
    padding: 8px;
  }

  &__loader {
    color: color('primary-blue');
  }
}
</style>
