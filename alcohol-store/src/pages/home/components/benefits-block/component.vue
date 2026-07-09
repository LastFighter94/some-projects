<template>
  <BenefitsBlockDesktop :benefits="benefits" :class="b('desktop')" />
  <BenefitsBlockMobile :id="id" :benefits="benefits" :class="b('mobile')" />
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { BenefitsBlockDesktop } from '~/pages/home/components/benefits-block/desktop';
import { BenefitsBlockMobile } from '~/pages/home/components/benefits-block/mobile';
import { SvgIcons } from '~/shared/ui/svg/model.ts';
import { routerName } from '~/router';

const { b } = useStyle('benefits-block');

defineProps<{
  id: number;
}>();

const benefits: {
  icon: keyof typeof SvgIcons;
  text: string;
  linkText: string;
  link: string;
}[] = [
  {
    icon: 'benefitIconOne',
    text: 'Качественная продукция с лицензиями и сертификатами',
    linkText: 'Смотреть сертификаты',
    link: routerName.LICENSES,
  },
  {
    icon: 'benefitIconTwo',
    text: '40 пунктов самовывоза по всей Москве',
    linkText: 'Адреса магазинов',
    link: routerName.SHOP_ADDRESSES,
  },
  {
    icon: 'benefitIconThree',
    text: 'Скидка до 10% для наших постоянных клиентов',
    linkText: 'Клубная карта',
    link: routerName.CLUB_PROGRAM,
  },
  {
    icon: 'benefitIconFour',
    text: 'Бесплатная доставка по Москве от 6 000 ₽',
    linkText: 'Подробнее о доставке',
    link: routerName.INDEX,
  },
];
</script>

<style scoped lang="scss">
$block: 'benefits-block';

/* Блок banner-slider */
.#{$block} {
  &__desktop {
    display: none;

    @include tablet {
      display: flex;
    }
  }

  &__mobile {
    display: flex;

    @include tablet {
      display: none;
    }
  }
}
</style>
