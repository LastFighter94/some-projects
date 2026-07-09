<template>
  <div :class="b(true)">
    <p :class="b('title')">
      {{ letter }}
    </p>
    <div :class="b('medicines')">
      <NuxtLink
        v-for="(item, index) in items"
        :key="index"
        :class="b('medicine-name')"
        :to="routerPath.ospId(item.url)"
      >
        {{ item.name }}
      </NuxtLink>
    </div>

    <div :class="b('medicines-mobile')">
      <NuxtLink
        v-for="(item, index) in filteredMedicines"
        :key="index"
        :class="b('medicine-name')"
        :to="routerPath.ospId(item.url)"
      >
        {{ item.name }}
      </NuxtLink>
    </div>
    <p v-if="items.length > count" :class="b('more')" @click="showAllMedicines">
      {{ getShowMoreText }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { OspItemsResponseById } from '@/entities/osp';
import { routerPath } from '@/router';

const props = defineProps({
  letter: {
    type: String,
    required: true,
  },
  items: {
    type: Array as PropType<OspItemsResponseById>,
    default: () => [],
  },
});

const count = ref(4);

function showAllMedicines(): void {
  if (count.value === props.items.length) {
    count.value = 4;
  } else count.value = props.items.length;
}

const filteredMedicines = computed(() => {
  return props.items.slice(0, count.value);
});

const getShowMoreText = computed(() => {
  return count.value !== props.items.length ? 'Показать все' : 'Скрыть';
});

const { b } = useStyle('osp-medicines');
</script>

<style scoped lang="scss">
$block: 'osp-medicines';

.#{$block} {
  border-top: 1px solid color(grey-concrete);

  @include desktop {
    display: flex;
  }

  &__title {
    font-size: 14px;
    color: #c5c5c5;

    @include tablet {
      font-size: 24px;
      line-height: 22px;
    }

    @include desktop {
      max-width: 205px;
      width: 100%;
    }
  }

  &__medicine-name {
    color: color(primary);
    font-size: 14px;
    line-height: 20px;
    padding: 6px 0;

    @include tablet {
      font-size: 15px;
    }

    @include desktop {
      font-size: 16px;
    }

    @include hover {
      color: color(secondary);
    }
  }

  &__medicines {
    display: none;

    @include tablet {
      display: grid;
      width: 100%;
      column-gap: 10px;
      grid-template-columns: repeat(5, 1fr);
    }
  }

  &__medicines-mobile {
    display: grid;
    width: 100%;
    column-gap: 10px;
    grid-template-columns: repeat(2, 1fr);

    @include tablet {
      display: none;
    }
  }

  &__more {
    color: color(primary);
    font-weight: 700;
    font-size: 14px;
    margin-left: 5px;

    @include tablet {
      display: none;
    }
  }
}

.#{$block}--theme--gz {
  padding: 20px 10px;

  @include tablet {
    margin: 0 -20px;
    padding: 20px;
  }

  @include small-desktop {
    margin: 0;
    padding: 30px 20px;
  }

  .#{$block} {
  }
}

.#{$block}--theme--366 {
  padding: 20px 15px;

  .#{$block} {
  }
}
</style>
