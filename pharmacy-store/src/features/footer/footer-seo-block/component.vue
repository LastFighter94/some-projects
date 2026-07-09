<template>
  <div v-if="seoHtml" :class="b(true)">
    <UiContainer>
      <p :class="b('html')" v-html="seoHtml" />
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { UiContainer } from '@/shared/ui/blocks/container';
import { useFooterSeoStore } from '@/features/footer/footer-seo-block/store.ts';
import { useCityStore } from '@/entities/city';

const footerSeoStore = useFooterSeoStore();
const cityStore = useCityStore();

const { b } = useStyle('footer-seo-block');

const seoHtml = computed(() => {
  if (!footerSeoStore.seoHtml) {
    return null;
  }

  return footerSeoStore.seoHtml.replace('{region}', cityStore.activeCityName.trim());
});
</script>

<style scoped lang="scss">
$block: 'footer-seo-block';

.#{$block} {
  padding: 40px 16px 60px;

  @include tablet {
    padding: 40px 0;
  }

  @include desktop {
    border-bottom: 1px solid #ededed;
  }

  &__html {
    padding: 12px;
    border-radius: 8px;
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__html {
      @include fontRegular;
      background-color: #ecf4fa;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__html {
      @include fontCapture;
      background-color: color(blue-gray-fon);
    }
  }
}
</style>
