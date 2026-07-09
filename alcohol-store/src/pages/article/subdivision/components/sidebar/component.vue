<template>
  <div :class="b()">
    <div :class="b('desktop')">
      <div :class="b('top')">
        <p :class="b('share-text')">Поделиться статьей</p>
        <div :class="b('social-media')">
          <img :class="b('image')" :src="ok" alt="" />
          <img :class="b('image')" :src="tg" alt="" />
          <img :class="b('image')" :src="vk" alt="" />
          <img :class="b('image')" :src="shareLink" alt="" />
        </div>
      </div>

      <ListItems
        :list-arr="listItemData"
        @scroll-to-section="
          (id) => {
            $emit('scroll-to-section', id);
          }
        "
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import ok from '~/assets/images/ok.png';
import { ListItems } from '~/features/menu-id';
import tg from '~/assets/images/tg.png';
import vk from '~/assets/images/vk.png';
import shareLink from '~/assets/images/share-link.png';
import { listItemData } from '~/pages/article/subdivision/components/sidebar/model';
import { useStyle } from '~/shared/lib/style';

defineEmits(['scroll-to-section']);

const { b } = useStyle('subdivision-sidebar');
</script>

<style scoped lang="scss">
$block: 'subdivision-sidebar';

.#{$block} {
  &__top {
    max-width: 440px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 20px;
    border-radius: 16px;
    background-color: color(soft-violet);
    margin-bottom: 20px;
  }

  &__share-text {
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 600;
    line-height: 140%;
  }

  &__social-media {
    display: flex;
    gap: 8px;
  }

  &__image {
    width: 32px;
    height: 32px;
    cursor: pointer;
  }

  &__list {
    margin-top: 20px;
  }
}
</style>
