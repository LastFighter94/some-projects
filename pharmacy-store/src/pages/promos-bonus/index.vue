<template>
  <div :class="b()">
    <UiBreadcrumbs :list="getBreadCrumbs" />

    <UiContainer>
      <div :class="b('content')">
        <PartnersMenu />

        <div :class="b('promo')">
          <PromosBonusItem
            title="100 бонусов всем именниникам! Акция от сети аптек Горздрав"
            :image="BonusBirthdayImage"
          >
            <div>
              <p :class="b('text')">
                Вы уже знаете, как пройдет этот день? Есть еще идея!
                Позаботьтесь сегодня о себе и своем здоровье.
              </p>
              <p :class="b('text')">
                Получите в подарок 100 бонусов на карту ГОРЗДРАВ и используйте
                их в течение 30 дней.
              </p>
              <p :class="b('text')">
                Будьте здоровы! Сейчас это особенно ценно!
              </p>

              <p :class="b('stock-company')">
                *Организатор акции — ООО «АПТЕКА-А.в.е» (ИНН 7705947629, ОГРН
                1117746309526. Юридический адрес: 115093, г. Москва, ул. Большая
                Серпуховская, д. 48, стр. 1, комната 3). В день рождения
                владельца карты ГОРЗДРАВ, по которой в базе данных оператора
                программы указан день рождения владельца карты, на карту
                начисляется 100 бонусов. Бонусы доступны к списанию только при
                покупках от 500 р. Подарочные бонусы действительны в течение 30
                календарных дней с даты их начисления на карту. 1 бонус — это 1
                рубль скидки. При предъявлении карты ГОРЗДРАВ условия иных
                бонусных/дисконтных программ не действуют. Реклама. Более
                подробную информацию вы можете получить по телефону справочной
                службы: + 7(499) 653-62-77. Реклама. Вы получили это письмо
                потому что выразили свое согласие получать сообщения от
                ГОРЗДРАВ.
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
import BonusBirthdayImage from '@/public/promos/promo-image-2.jpg';
import { PromosBonusItem } from '@/features/partners/promos-bonus-item';
import { UiBreadcrumbs, Breadcrumb } from '@/shared/ui/breadcrumbs';
import { PartnersMenu } from '@/features/partners/partners-menu';
import { UiContainer } from '@/shared/ui/blocks/container';
import { routerPath } from '@/router';
import { useStyle } from '@/shared/lib/style';
import { seoConfig } from '@/shared/config';

const pageUrl = useRequestURL();
const getBreadCrumbs = ref<Breadcrumb[]>([
  {
    name: 'Главная',
    link: routerPath.index(),
  },
  {
    name: 'Bonus34',
  },
]);

useSeoMeta(seoConfig.promoBonusPages(pageUrl));

const { b } = useStyle('bonus-34');
</script>

<style scoped lang="scss">
$block: 'bonus-34';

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
    @include fontCapture(19px);
    margin-top: 10px;

    @include small-desktop {
      @include fontRegular;
      margin-top: 24px;
    }
  }

  &__stock-company {
    margin-top: 10px;
    @include fontMedSmall();
  }
}
</style>
