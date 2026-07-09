<template>
  <UiContainer>
    <div :class="b(true)">
      <p :class="b('text')">* Относится к гамме Anthelios.</p>
      <p :class="b('text')">**Относится к брендам Vichy и La Roche-Posay.</p>
      <p :class="b('text')">*** 1 балл - 1 рубль.</p>
      <p :class="b('text')">
        ****В акции участвуют покупки, совершенные в период с 01 июля по 31
        августа. Период начисления баллов с 09 июля по 30 сентября.
      </p>
      <p :class="b('text')">
        Информацию об Организаторе Акции, правилах её проведения, количестве
        подарков, сроках, месте и порядке их получения в «подробных условиях
        розыгрыша.
      </p>
      <p :class="b('text')">
        Anthelios uvmune 400 — солнцезащитный невидимый флюид для лица spf 50+.
        Capital soleil — солнцезащитное увлажняющее масло spf50+. Laboratoires —
        Лаборатории. SPF — фактор защиты от солнца. UVB — ультрафиолетовые лучи
        типа Б, UVA – ультрафиолетовые лучи типа А. Long UVA — длинноволновые
        лучи лучи типа А. Antioxidant — Антиоксидантный. Very high protection —
        Очень высокая степень защиты. Cell protect invisible oil —
        солнцезащитное масло. Face, body and hair ends — Лицо, тело и кончики
        волос. Very water resistant — Очень устойчив к воде. Hypoallergenic —
        Гипоаллергенно. Ml — мл. UVMUNE 400 — УВМЬЮН 400. Ultimate protection
        ultra long UVA — надежная защита от ультрадлинных ультрафиолетовых лучей
        типа А (380-400 нм). нм). Ветскин - влажная кожа.
      </p>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { UiContainer } from '@/shared/ui/blocks/container';

const { b } = useStyle('description');
</script>

<style scoped lang="scss">
$block: 'description';

.#{$block} {
  margin: 0 auto;
  padding: 10px 10px 10px;

  @include tablet {
    padding-top: 91px;
  }

  &__text {
    font-weight: 400;
    color: color(black-dark);

    &:last-child {
      margin-top: 30px;
    }

    @include tablet {
      @include fontRegH4;
    }
  }
}
</style>
