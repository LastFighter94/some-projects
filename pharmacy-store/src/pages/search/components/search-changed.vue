<template>
  <div v-if="fixedQuery && initialQuery" :class="b()">
    <div :class="b('search-info')">
      Показаны результаты по запросу <b>{{ fixedQuery }}</b>
      <br />
      <div :class="b('second-row-search')">
        Искать вместо этого
        <span :class="b('new-search')" @click="newSearchClicked">{{
          initialQuery.trim()
        }}</span>
        ?
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style.ts';
import emitter from '@/utils/globalEventEmitter';

const { b } = useStyle('search-changed');

const props = defineProps({
  initialQuery: {
    type: String,
    default: '',
  },
  fixedQuery: {
    type: String,
    default: '',
  },
});

function newSearchClicked() {
  emitter.emit('SearchChanged', props.initialQuery);
}
</script>

<style scoped lang="scss">
$block: 'search-changed';

.#{$block} {
  &__search-info {
    padding: 0 16px 16px;
    @include fontCapture();

    @include desktop {
      @include fontRegular();
      padding: 0;
      padding-bottom: 20px;
    }
  }

  &__second-row-search {
    margin-top: 8px;
  }

  &__new-search {
    @include fontBoldCapture();
    color: color(primary);
    text-decoration: underline;
    transition: color 0.25s;

    @include desktop {
      @include fontSemiBoldRegular();
    }

    @include hover {
      text-decoration: none;
      color: color(secondary);
    }
  }
}
</style>
