<template>
  <div :class="b()">
    <UiContainer>
      <span :class="b('page-title')"> Оплата и возврат </span>
      <div :class="b('page-wrapper')">
        <div :class="b('left-side')">
          <div :class="b('main-info')">
            <UiSelect
              v-model="selectedValue"
              :class="b('select-options')"
              :options="selectValues"
              :width="'100%'"
            />

            <div :class="b('main-info-description')">
              <p>
                В соответствии с Законодательством РФ и города Москвы мы не
                осуществляем доставку и дистанционную продажу алкогольной
                продукции. Весь ассортимент и цены на сайте представлены в
                информационных целях.
              </p>

              <p>
                Все напитки из каталога вы можете приобрести в нашем фирменном
                магазине. Чтобы быть уверенным, что в момент посещения любого из
                магазинов все напитки будут в наличии, вы можете зарезервировать
                понравившиеся товары.
              </p>

              <UiNotification
                :class="b('notification')"
                text="Обратите внимание, что мы не осуществляем продажу алкогольной продукции в ночное время!"
              />
            </div>
          </div>

          <div ref="one" :class="b('delivery')">
            <span :class="b('section-title')">Доставка</span>

            <div :class="b('delivery-content')">
              <div :class="b('content-div')">
                <span :class="b('title-of-div-section')">
                  <SvgIcon :class="b('icon-purple')" name="profile" />

                  Доставка физическим лицам
                </span>

                <div :class="b('icons-with-text-chips-div')">
                  <IconWithTextChip
                    :icon="'location'"
                    :text="'Самовывоз из ПВЗ'"
                  />
                </div>

                <UiNotification
                  :class="b('notification-inherit-bg')"
                  text="Обратите внимание, что мы не осуществляем продажу алкогольной продукции в ночное время!"
                />

                <span :class="b('text-amethyst')">
                  Смотреть все пункты выдачи рядом &nbsp;
                  <SvgIcon :name="'arrowRight'" />
                </span>
              </div>
              <div :class="b('content-div')">
                <span :class="b('title-of-div-section')">
                  <SvgIcon :class="b('icon-purple')" name="svgUrLic" />

                  Доставка юридическим лицам
                </span>

                <div :class="b('icons-with-text-chips-div')">
                  <IconWithTextChip
                    :icon="'location'"
                    :text="'Самовывоз из ПВЗ'"
                  />

                  <IconWithTextChip
                    :icon="'svgTruckTwo'"
                    :text="'Курьерская доставка'"
                  />
                </div>

                <span
                  >Доставка заказа юридическим лицам бесплатная от любой суммы
                  заказа.
                </span>

                <span :class="b('text-amethyst')">
                  Смотреть все пункты выдачи рядом &nbsp;
                  <SvgIcon :name="'arrowRight'" />
                </span>

                <div :class="b('pseudo-hr')" />

                <b>Возможен бесплатный подъем курьером на этаж при условиях:</b>

                <ul>
                  <li>
                    возможность парковки нашего транспорта непосредственно возле
                    подъезда;
                  </li>
                  <li>наличие рабочего лифта;</li>
                  <li>
                    расстояние от лифта до вашей двери не должно превышать 10
                    метров.
                  </li>
                </ul>
              </div>
              <div :class="b('content-div')">
                <span :class="b('title-of-div-section')">
                  <SvgIcon :class="b('icon-purple')" name="svgGuarantee" />
                  Гарантии
                </span>

                <span
                  >Вся продукция, реализуемая компанией «WineStreet», получена
                  от официального поставщика и имеет соответствующие
                  сертификаты. По предварительному требованию вы можете получить
                  их вместе с заказом.
                </span>
              </div>
            </div>
          </div>

          <div ref="two" :class="b('payment')">
            <span :class="b('section-title')">Оплата</span>

            <div :class="b('payment-content')">
              <UiNotification
                :class="b('notification')"
                text="При покупке алкогольной продукции необходимо предъявить паспорт. Лицо, принимающее ранее зарезервированные алкогольные напитки, должно быть совершеннолетним. Алкоголь не отпускается лицам младше 18 лет."
              />

              <div :class="b('payment-content-details')">
                <div :class="b('content-div')">
                  <span :class="b('title-of-div-section')">
                    <SvgIcon :class="b('icon-purple')" name="profile" />

                    Оплата физическим лицам
                  </span>

                  <div :class="b('icons-with-text-chips-div', { row: true })">
                    <IconWithTextChip :icon="'creditCard'" :text="'Картой'" />

                    <IconWithTextChip :icon="'cash'" :text="'Наличными'" />
                  </div>
                </div>
                <div :class="b('content-div')">
                  <span :class="b('title-of-div-section')">
                    <SvgIcon :class="b('icon-purple')" name="svgUrLic" />

                    Оплата юридическим лицам
                  </span>

                  <div :class="b('icons-with-text-chips-div', { row: true })">
                    <IconWithTextChip :icon="'creditCard'" :text="'Картой'" />

                    <IconWithTextChip
                      :icon="'svgSettlementBankAccount'"
                      :text="'На расчетный счет'"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div ref="three">
            <span :class="b('section-title')">Возврат</span>

            <div :class="b('return')">
              <div :class="b('sub-section')">
                <b>Вы можете вернуть товар, если обнаружили:</b>

                <ul>
                  <li>повреждение или протекание упаковки,</li>
                  <li>повреждение этикетки,</li>
                  <li>некачественный продукт внутри упаковки.</li>
                </ul>

                <span>
                  Для подтверждения того, что приобретенные у нас напитки
                  оказались некачественными, требуется предоставить результат
                  экспертизы. В случае подтверждения низкого качества продукта
                  стоимость экспертизы компенсируется вместе с возвратом денег
                  за товар
                </span>

                <b>Вы вправе отказаться от покупки, если продавец:</b>

                <ul>
                  <li>
                    передал меньшее количество товара, чем определено договором,
                  </li>
                  <li>
                    передал товары с нарушением номенклатуры (например, если вы
                    заказали полусладкое вино, а получили сухое),
                  </li>
                  <li>поставил товар без надлежащей тары и упаковки.</li>
                </ul>

                <span>
                  В этих случаях покупатель имеет право возвратить товар, если
                  товар не был в употреблении, не нарушена его упаковка и
                  сохранен товарный вид.
                </span>
              </div>

              <div :class="b('sub-section')">
                <span :class="b('title-of-subsection-div')">
                  Порядок возврата
                </span>

                <div :class="b('payment-return-process')">
                  <SvgIcon :class="b('icon-grey')" name="svgStoreFront" />
                  Возврат товара осуществляется в магазине по тому адресу, по
                  которому осуществлялась покупка
                </div>

                <div :class="b('payment-return-process')">
                  <SvgIcon :class="b('icon-grey')" name="svgCalendar" />
                  Максимальный срок возврата товара ненадлежащего качества
                  продавцу: в течение всего срока годности товара.
                </div>

                <div :class="b('payment-return-process')">
                  <SvgIcon :class="b('icon-grey')" name="svgArrowCircleBack" />
                  Продавец обязан заменить некачественный товар в течение 7
                  (семи) дней или вернуть деньги за некачественный товар в
                  течение 10 (десяти) дней с момента обращения покупателя.
                </div>

                <b>
                  Возврат стоимости товара производится с обязательным
                  предоставлением покупателем:
                </b>

                <ul>
                  <li>
                    копии документа, удостоверяющего личность Покупателя, и
                    скан-копией заявления установленного образца;
                  </li>
                  <li>
                    электронного письма с указанием платежных реквизитов,
                    направленного по адресу
                    <span :class="b('text-amethyst')">info@winestreet.ru.</span>
                  </li>
                </ul>

                <b>
                  Возврат осуществляется в соответствии с действующим
                  законодательством:
                </b>

                <ul>
                  <li>
                    Закон РФ от 07.02.1992 N 2300-1 (ред. от 05.05.2014) «О
                    защите прав потребителей».
                  </li>
                  <li>
                    Постановление Правительства РФ от 19.01.1998 N 55 «Об
                    утверждении Правил продажи отдельных видов товаров, перечня
                    товаров длительного пользования, на которые не
                    распространяется требование покупателя о безвозмездном
                    предоставлении ему на период ремонта или замены аналогичного
                    товара, и перечня непродовольственных товаров надлежащего
                    качества, не подлежащих возврату или обмену на аналогичный
                    товар других размера, формы, габарита, фасона, расцветки или
                    комплектации.
                  </li>
                </ul>
              </div>

              <div :class="b('sub-section')">
                <span :class="b('title-of-subsection-div')">
                  Дополнительное соглашение
                </span>

                <span>
                  Резервируя товар, вы подтверждаете, что ознакомились с ним в
                  магазине компании «WineStreet».
                </span>

                <span>
                  При резервировании товара вы даете согласие на обработку и
                  хранение ваших персональных данных.
                </span>
              </div>
            </div>
          </div>
        </div>

        <div :class="b('right-side')">
          <p
            v-for="item in sectionsArr"
            :key="item.id"
            :class="b('list-item', { 'is-active': activeId === item.id })"
            @click="() => scrollToSection(item.id)"
          >
            {{ item.label }}
          </p>
        </div>
      </div>
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { type ComponentPublicInstance, ref, watch } from 'vue';
import { UiContainer } from '~/shared/ui/blocks/container';
import { useStyle } from '~/shared/lib/style';
import { type IListItemData } from '~/features/menu-id/model.ts';
import { isPseudoMobile } from '~/shared/lib/browser';
import { UiNotification } from '~/shared/ui/ui-other/notification';
import { UiSelect } from '~/shared/ui/ui-input/select';
import { SvgIcon } from '~/shared/ui/svg';
import { IconWithTextChip } from '~/pages/payment-return/components';

const { b } = useStyle('payment-return-block');

const sectionsArr = ref<IListItemData[]>([
  { id: 0, label: 'Доставка' },
  { id: 1, label: 'Оплата' },
  { id: 2, label: 'Возврат' },
]);

const selectValues = ref<{ label: string; value: number }[]>([]);
const selectedValue = ref<number>(0);

sectionsArr.value.forEach((i: IListItemData) => {
  selectValues.value.push({ label: i.label, value: i.id });
});

const one = ref<ComponentPublicInstance | HTMLElement | null>(null);
const two = ref<ComponentPublicInstance | HTMLElement | null>(null);
const three = ref<ComponentPublicInstance | HTMLElement | null>(null);

const activeId = ref(0);
const sectionRefs = [one, two, three];
const isListOpened = ref(false);

const scrollToSection = (id: number) => {
  activeId.value = id;

  const refValue = sectionRefs[id]?.value;
  const target =
    refValue && '$el' in refValue
      ? (refValue.$el as HTMLElement)
      : (refValue as HTMLElement | null);

  if (target) {
    const top =
      target.getBoundingClientRect().top +
      (isPseudoMobile() ? window.scrollY - 120 : window.scrollY - 100);
    window.scrollTo({ top, behavior: 'smooth' });
  }

  isListOpened.value = false;
};

watch(
  selectedValue,
  (value) => {
    scrollToSection(value);
  },
  { deep: true, immediate: true },
);
</script>

<style scoped lang="scss">
$block: 'payment-return-block';

.#{$block} {
  font-family: Manrope, serif;
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 140%; /* 19.6px */
  color: color('graphite');

  @include tablet {
    font-size: 16px;
    letter-spacing: 0.16px;
  }

  &__page-title {
    color: color('text-pr');
    font-size: 28px;
    font-style: normal;
    font-weight: 700;
    line-height: 120%; /* 33.6px */
    margin-bottom: 16px;
    display: block;
    margin-top: 12px;

    @include tablet {
      font-size: 40px;
      margin-bottom: 28px;
    }
  }

  &__page-wrapper {
    display: flex;
    justify-content: space-between;
    gap: 40px;
    align-items: flex-start;
    align-self: stretch;
  }

  &__main-info-description {
    display: flex;
    flex-direction: column;

    @include tablet {
      gap: 16px;
    }
  }

  &__select-options {
    display: block;
    margin-bottom: 24px;

    @include tablet {
      display: none;
    }
  }

  &__notification {
    margin-top: 16px;

    @include tablet {
      margin-top: 0;
    }

    &-inherit-bg {
      background-color: inherit;
      padding: 0;
      color: color('graphite');
    }
  }

  &__left-side {
    display: flex;
    flex-direction: column;
    gap: 24px;

    @include tablet {
      gap: 32px;
    }
  }

  &__section-title {
    color: color('text-pr');
    font-size: 22px;
    font-style: normal;
    font-weight: 700;
    line-height: 120%; /* 28.8px */
    margin-bottom: 16px;
    display: block;

    @include tablet {
      margin-bottom: 24px;
    }
  }

  &__delivery-content {
    display: flex;
    flex-direction: column;
    gap: 8px;

    @include tablet {
      gap: 16px;
    }
  }

  &__payment-content {
    display: flex;
    flex-direction: column;
    gap: 20px;

    &-details {
      display: flex;
      flex-direction: column;
      gap: 8px;

      @include tablet {
        flex-direction: row;
        gap: 16px;
      }

      > div {
        width: 100%;
      }
    }
  }

  &__content-div {
    display: flex;
    padding: 24px;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    gap: 20px;
    border-radius: 16px;
    background-color: color('light-grey');

    @include tablet {
      gap: 16px;
    }
  }

  &__icons-with-text-chips-div {
    display: flex;
    flex-direction: column;
    gap: 8px;

    @include tablet {
      flex-direction: row;
    }

    &--row {
      flex-direction: row;
    }
  }

  &__title-of-div-section {
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%; /* 19.2px */
    color: color('text-pr');
    font-family: Manrope, serif;
    display: flex;
    gap: 16px;

    @include tablet {
      font-size: 20px;
      line-height: 130%; /* 26px */
      gap: 8px;
    }
  }

  &__sub-section {
    display: flex;
    flex-direction: column;
    gap: 8px;

    @include tablet {
      gap: 12px;
    }
  }

  &__title-of-subsection-div {
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%; /* 19.2px */
    color: color('text-pr');
    font-family: Manrope, serif;
    margin-bottom: 4px;

    @include tablet {
      font-size: 20px;
      line-height: 130%; /* 26px */
    }
  }

  &__payment-return-process {
    display: flex;
    gap: 10px;
    align-items: start;
  }

  &__icon-purple {
    color: color('amethyst-purple');
  }

  &__icon-purple {
    color: color('graphite');
  }

  &__right-side {
    display: none;

    @include tablet {
      display: flex;
      flex-direction: column;
      max-width: 392px;
      width: 100%;
      gap: 2px;
      position: sticky;
      top: 90px; /* расстояние от верхнего края экрана */
    }
  }

  &__list-item {
    max-width: 440px;
    padding: 9px 0 9px 17px;
    font-size: 16px;
    font-weight: 500;
    line-height: 140%;
    letter-spacing: 0.16px;
    border-radius: 12px;
    background-color: color('light-grey');

    @include hover {
      background-color: color('lite-violet-low');
    }

    &--is-active {
      background-color: color('grey-tab');
      color: color('white');
      font-weight: 600;

      @include hover {
        background-color: color('grey-tab');
      }
    }
  }

  &__text-amethyst {
    color: color('amethyst-purple');
    font-weight: 600;
    line-height: 140%; /* 22.4px */
    display: flex;
    align-items: center;
  }

  &__pseudo-hr {
    height: 1px;
    display: block;
    width: 100%;
    background-color: color('grey-line');

    @include tablet {
      margin: 4px 0;
    }
  }

  &__return {
    display: flex;
    flex-direction: column;
    gap: 16px;

    @include tablet {
      gap: 20px;
    }
  }
}
</style>
