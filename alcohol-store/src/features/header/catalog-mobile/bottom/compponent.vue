<template>
  <div :class="b()">
    <div :class="b('websites')">
      <img :class="b('website')" :src="Ok" alt="ok" />
      <img :class="b('website')" :src="Vk" alt="vk" />
    </div>
    <FooterInfo />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { FooterInfo } from '~/features/footer/info';
import Ok from '@/assets/images/ok.png';
import Vk from '@/assets/images/vk.png';

const { b } = useStyle('header-catalog-bottom');
</script>

<style scoped lang="scss">
$block: 'header-catalog-bottom';

.#{$block} {
  margin-top: 10px;
  padding: 16px 14px;
  border-radius: 12px;
  background-color: color(light-grey);

  @include small-desktop {
    display: none;
  }

  &__websites {
    display: flex;
    gap: 8px;
  }
}
</style>
