<template>
  <div :class="b()">
    <p :class="b('title')">Публичная оферта - Горздрав</p>
    <div>
      <OfertaDescription />
      <OfertaRequisites />
    </div>
  </div>
</template>

<script setup lang="ts">
import { OfertaRequisites } from '@/pages/oferta/components/requisites';
import { OfertaDescription } from '@/pages/oferta/components/description';
import { useStyle } from '@/shared/lib/style';

const { b } = useStyle('oferta');
</script>

<style scoped lang="scss">
$block: 'oferta';

.#{$block} {
  padding: 0 16px;

  @include tablet {
    padding: 0;
  }

  &__title {
    @include fontMedH3Little;
    margin-bottom: 10px;

    @include tablet {
      @include fontMedH2;
    }

    @include desktop {
      @include fontMed34;
    }
  }
}
</style>
