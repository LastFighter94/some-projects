<template>
  <div :class="b()">
    <UiContainer with-paddings>
      <HeadSection :city="'Москва'" />

      <ShopAddressesContent />

      <FaqBlock
        :name="'Вопросы и ответы'"
        :button-text="'Смотреть все ответы'"
      />
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { UiContainer } from '~/shared/ui/blocks/container';
import { HeadSection } from '~/pages/shop-addresses/components/head-section';
import { ShopAddressesContent } from '~/pages/shop-addresses/components/content';

import { useStyle } from '~/shared/lib/style';
import { FaqBlock } from '~/features/faq-block';

const { b } = useStyle('shop-addresses-page');
</script>

<style scoped lang="scss">
$block: 'shop-addresses-page';

.#{$block} {
}
</style>
