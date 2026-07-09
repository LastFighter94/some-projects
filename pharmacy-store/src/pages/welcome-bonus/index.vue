<template>
  <div>
    <UiBreadcrumbs :list="getBreadCrumbs" />

    <UiContainer>
      <div :class="b('content')">
        <PartnersMenu />

        <div :class="b('promo')">
          <PromosBonusItem :title="title" :image="CardBonusImage">
            <div>
              <p :class="b('text')">
                100 бонусов – это ваша скидка 100 рублей на покупки от 500
                рублей в аптеках «ГОРЗДРАВ»!
              </p>
              <p :class="b('text')">
                <span>Для активации карты зарегистрируйтесь на сайте.</span>
                Копите бонусы и оплачивайте до 99% стоимости покупки.
                Используйте акционные бонусы в течение 30 дней с момента
                начисления. Забыли карту ГОРЗДРАВ дома? Не волнуйтесь, по Вашему
                желанию мы начислим и спишем ваши бонусы по номеру телефона.
              </p>

              <p :class="b('note')">
                Еще больше выгоды для здоровья в ГОРЗДРАВ!
              </p>
            </div>
          </PromosBonusItem>
        </div>
      </div>
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRequestURL } from 'nuxt/app';
import CardBonusImage from '@/public/promos/promo-image-1.jpg';
import { PromosBonusItem } from '@/features/partners/promos-bonus-item';
import { PartnersMenu } from '@/features/partners/partners-menu';
import { UiContainer } from '@/shared/ui/blocks/container';
import { Breadcrumb, UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { routerPath } from '@/router';
import { useStyle } from '@/shared/lib/style';
import { seoConfig } from '@/shared/config';

const getBreadCrumbs = ref<Breadcrumb[]>([
  {
    name: 'Главная',
    link: routerPath.index(),
  },
  {
    name: 'welcomebonus_gorzdrav',
  },
]);
const pageUrl = useRequestURL();
const title = ref(
  'Активируйте бонусную карту ГОРЗДРАВ и получите 100 приветственных бонусов в подарок!',
);

useSeoMeta(seoConfig.promoBonusPages(pageUrl));

const { b } = useStyle('welcome-bonus');
</script>

<style scoped lang="scss">
$block: 'welcome-bonus';

.#{$block} {
  &__content {
    border: 1px solid color(grey-whisper);

    @include desktop {
      padding: 0;
      display: flex;
    }
  }

  &__promo {
    padding: 16px;

    @include desktop {
      padding: 40px;
    }
  }

  &__text {
    margin-top: 10px;
    @include fontRegular15;

    & span {
      font-weight: 700;
    }
  }

  &__note {
    @include fontRegular15;
    margin-top: 10px;

    @include tablet {
      @include fontBoldH5;
      margin-top: 50px;
    }
  }
}
</style>
