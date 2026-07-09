<template>
  <div
    :class="b({
      'is-deleted': row.isDeleted,
    })"
    @click="onClick"
  >
    <img v-if="image" :src="image" :class="b('image')" alt="" />

    <span :class="b('name')">{{ row.name }}</span>

    <div
      v-if="label"
      :class="b('label', {
        'is-deleted': row.isDeleted,
        'is-changed': row.isChanged,
      })">{{ label }}</div>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { useRouter } from 'vue-router';
import { useMultimedia } from '@/composables/multimedia';
import { useStyle } from '@/utils/style';
import { ProductPhotoSizes } from '@/api/model/product';
import { RouterNames } from '@/router/model';

const { b } = useStyle('table-data-name');

const props = defineProps({
  row: {
    type: Object as PropType<any>,
    default: () => ({}),
  },
  field: {
    type: String,
    default: '',
  },
});

const router = useRouter();

const multimedia = useMultimedia();

const image = computed(() => {
  if (!props.row.image) {
    return null;
  }

  const links = props.row?.image?.links || {};

  if (!Object.keys(links).length) {
    return null;
  }

  const image = links[ProductPhotoSizes.xsRetina] || null;

  return image ? multimedia.getSrc(image) : null;
});

const label = computed(() => {
  if (props.row.isChanged) {
    return 'изменен';
  }

  if (props.row.isDeleted) {
    return 'удален';
  }

  return null;
});

function onClick() {
  router.push({
    name: RouterNames.catalogProductsItem,
    params: {
      id: props.row.id,
    },
  });
}

</script>

<style scoped lang="scss">
.table-data-name {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;

  &:hover {
    .table-data-name__name {
      color: color('primary-blue');
      text-decoration: underline;
    }
  }

  &__image {
    display: flex;
    object-fit: contain;
    width: 48px;
    height: 48px;
    border-radius: 8px;
    overflow: hidden;
    align-items: center;
  }

  &__label {
    @include font10;
    padding: 2px 6px;
    border-radius: 4px;

    &--is-changed {
      background: color('secondary-yellow-1');
      color: color('accent-yellow')
    }

    &--is-deleted {
      background: color('secondary-red-1');
      color: color('secondary-red')
    }
  }

  &--is-deleted {
    .table-data-name {
      &__image {
        opacity: .5;
      }

      &__name {
        color: color('secondary-gray-3');
        text-decoration-line: line-through;
      }
    }
  }
}
</style>
