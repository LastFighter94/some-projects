<template>
  <div :class="b()">
    <div
      v-for="(requisite, index) in ofertaCompanyRequisites"
      :key="index"
      :class="b('requisite')"
    >
      <p :class="b('title')">{{ requisite.companyName }}</p>
      <p>Юридический адрес: {{ requisite.address }}</p>
      <p>ИНН {{ requisite.inn }}</p>
      <p>ОГРН {{ requisite.ogrn }}</p>
      <p>Р/с {{ requisite.rs }}</p>
      <p>к/с {{ requisite.ks }}</p>
      <p>БИК {{ requisite.bik }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ofertaCompanyRequisites } from '@/pages/oferta/components/requisites/model';
import { useStyle } from '@/shared/lib/style';

const { b } = useStyle('oferta-requisites');
</script>

<style scoped lang="scss">
$block: 'oferta-requisites';

.#{$block} {
  @include fontCapture(19px);

  @include small-desktop {
    @include fontRegular;
  }

  &__title {
    @include fontBoldCapture;

    @include small-desktop {
      @include fontBoldRegular;
    }
  }

  &__requisite {
    margin-bottom: 10px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
}
</style>
