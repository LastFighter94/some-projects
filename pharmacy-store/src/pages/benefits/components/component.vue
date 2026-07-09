<template>
  <div :class="b(true)">
    <p :class="b('title')">Ваши выгоды с картой</p>

    <div>
      <div :class="b('card')">
        <UiIcon :name="IconName.SHOPPING_BAG" is-filled />
        <div>
          <p>
            Предъявляйте карту при каждой покупке и мы вернем до 7% от стоимости
            покупки бонусами на вашу карту, в зависимости от группы товаров
          </p>
        </div>
      </div>

      <div :class="b('card')">
        <UiIcon :name="IconName.CARD_WITH_PERCENTAGE" is-filled />
        <div>
          <p>Используйте накопленные бонусы для получения скидки до 99%.</p>
          <p>1 бонус = 1 рубль.</p>

          <p :class="b('note')">
            Бонусы не списываются за покупку препаратов входящих в актуальный
            список
          </p>
        </div>
      </div>

      <div :class="b('card')">
        <UiIcon :name="IconName.MEGAPHONE_PROMOTION" is-filled />
        <div>
          <p>
            Получайте больше бонусов за участие в закрытых распродажах, акциях.
            Следите за акциями на сайте, а также в аптеке. Покупайте товар со
            специальными ценниками
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { UiIcon, IconName } from '@/shared/ui/icon';
import { useStyle } from '@/shared/lib/style';

const { b } = useStyle('benefits');
</script>

<style scoped lang="scss">
$block: 'benefits';

.#{$block} {
  padding: 0 16px;

  @include tablet {
    padding: 0;
  }

  @include desktop {
    padding: 28px 40px;
  }

  &__title {
    padding: 20px 20px 0 20px;
    @include fontCapture(19px);

    @include tablet {
      @include fontMed34;
      font-weight: 400;
    }
  }

  &__card {
    @include fontCapture(19px);
    padding: 16px 0;
    display: grid;
    grid-template-columns: 70px 1fr;
    border-bottom: 1px solid color(grey-whisper);

    @include tablet {
      @include fontRegular;
      padding: 30px 0 30px 30px;
      align-items: center;
      grid-template-columns: 130px 1fr;
    }
  }

  &__note {
    margin-top: 20px;
  }

  :deep(.ui-icon) {
    width: 46px !important;
    height: 49px !important;

    @include tablet {
      width: 70px !important;
      height: 76px !important;
    }
  }
}
</style>
