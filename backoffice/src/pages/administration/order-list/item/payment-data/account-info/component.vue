<template>
  <uiCollapse
    :class="b('collapse')"
    :label="$t('accountInfo.mainInfo')"
    :view="UiCollapseView.tertiary"
    force-show
  >
    <ul :class="b('info-list')">
      <li :class="b('info-list-item')">
        <span :class="b('info-list-label')">ID</span>
        <span :class="b('info-list-value')">1</span>
      </li>
      <li :class="b('info-list-item')">
        <span :class="b('info-list-label')">{{$t('accountInfo.supplier')}}</span>
        <span :class="b('info-list-value')">
          ООО “36.6-1”
          <span :class="b('info-list-description')">
            ИНН 3681380482, КПП 834944053, 780327, Россия,Ростовская область, Красногорск, 780327, Ростовская область,
            город Красногорск, пл. Гоголя, 46, тел: 88005553535, 88009113822
          </span>
        </span>
      </li>
      <li :class="b('info-list-item')">
        <span :class="b('info-list-label')">{{$t('accountInfo.issueDate')}}</span>
        <span :class="b('info-list-value')">24.04.2024</span>
      </li>
      <li :class="b('info-list-item')">
        <span :class="b('info-list-label')">{{$t('accountInfo.paymentTerm')}}</span>
        <span :class="b('info-list-value')">24.04.2024</span>
      </li>
      <li :class="b('info-list-item')">
        <span :class="b('info-list-label')">{{$t('accountInfo.responsible')}}</span>
        <span :class="b('info-list-value')">Черных Надежда</span>
      </li>
      <li :class="b('info-list-item')">
        <span :class="b('info-list-label')">{{$t('accountInfo.sum')}}</span>
        <span :class="b('info-list-value')">
          <span :class="b('bolder')">1 427 ₽</span>
        </span>
      </li>
    </ul>
  </uiCollapse>

  <uiCollapse
    :class="b('collapse')"
    :label="$t('accountInfo.accRecipients')"
    :view="UiCollapseView.tertiary"
    force-show
  >
    <ul :class="b('info-list')">
      <li :class="b('info-list-item')">
        <span :class="b('info-list-label')">{{$t('accountInfo.fio')}}</span>
        <span :class="b('info-list-value')">Константинов Иван</span>
      </li>
      <li :class="b('info-list-item')">
        <span :class="b('info-list-label')">{{$t('accountInfo.phone')}}</span>
        <span :class="b('info-list-value')">+7 910 000 00 00</span>
      </li>
      <li :class="b('info-list-item')">
        <span :class="b('info-list-label')">{{$t('accountInfo.email')}}</span>
        <span :class="b('info-list-value')">konstantinov_k@yandex.ru</span>
      </li>
    </ul>
  </uiCollapse>

  <uiCollapse
    :class="[b('collapse'), b('collapse-no-padding')]"
    :label="$t('accountInfo.products')"
    :view="UiCollapseView.tertiary"
    force-show
    no-padding
  >
    <uiTable
      :class="b('table')"
      :columns="tableColumns"
      :rows="products"
      :show-table-paginator="false"
      :view="UiTableViews.tertiary"
      disabled-shadows
    >
      <template #footer>
        <div :class="b('table-footer-container')">
          <ul :class="[b('info-list'), b('table-total-list')]">
            <li :class="b('table-subtotal-list-item')">
              <span :class="b('subtotal-label')">{{$t('accountInfo.sumWithoutDiscountAndTax')}}</span>
              <span :class="b('subtotal-value')">1427 ₽</span>
            </li>
            <li :class="b('table-subtotal-list-item')">
              <span :class="b('subtotal-label')">{{$t('accountInfo.deliverySum')}}</span>
              <span :class="b('subtotal-value')">0 ₽</span>
            </li>
            <li :class="b('table-subtotal-list-item')">
              <span :class="b('subtotal-label')">{{$t('accountInfo.discountSum')}}</span>
              <span :class="b('subtotal-value')">0 ₽</span>
            </li>
            <li :class="b('table-subtotal-list-item')">
              <span :class="b('subtotal-label')">{{$t('accountInfo.taxSum')}}</span>
              <span :class="b('subtotal-value')">0 ₽</span>
            </li>
            <li :class="b('table-total-list-item')">
              <span :class="b('total-label')">{{$t('accountInfo.commonSum')}}</span>
              <span :class="b('total-value')">1427 ₽</span>
            </li>
          </ul>
        </div>
      </template>
    </uiTable>
  </uiCollapse>

  <div :class="b('final-block')">
    <uiCollapse
      :class="[b('collapse'), b('collapse-payment')]"
      :label="$t('accountInfo.payment')"
      :view="UiCollapseView.tertiary"
      force-show
    >
      <ul :class="b('info-list')">
        <li :class="b('info-list-item')">
          <span :class="b('info-list-label')">{{$t('accountInfo.transactionId')}}</span>
          <span :class="b('info-list-value')">12324353546</span>
        </li>
        <li :class="b('info-list-item')">
          <span :class="b('info-list-label')">{{$t('accountInfo.status')}}</span>
          <span :class="b('info-list-value')">
            <uiChip
              label="Оплачен"
              color="--color-secondary-green"
              bg-color="--color-tertiary-green"
            />
          </span>
        </li>
        <li :class="b('info-list-item')">
          <span :class="b('info-list-label')">{{$t('accountInfo.date')}}</span>
          <span :class="b('info-list-value')">24.04.2024</span>
        </li>
        <li :class="b('info-list-item')">
          <span :class="b('info-list-label')">{{$t('accountInfo.sum')}}</span>
          <span :class="b('info-list-value')">1427 ₽</span>
        </li>
        <li>
          <span :class="b('info-list-label-small')">{{$t('accountInfo.paymentLink')}}</span>
          <div :class="b('info-list-input')">
            <formInput
              v-model:value="paymentLink"
              :class="b('input-payment-link')"
              disabled
            />
            <uiIcon
              :class="b('duplicate-icon')"
              name="duplicate"
              :size="20"
              @click="copyPaymentLink"
            />
          </div>
        </li>
      </ul>
    </uiCollapse>

    <uiCollapse
      :class="[b('collapse'), b('collapse-comment')]"
      :label="$t('accountInfo.comment')"
      :view="UiCollapseView.tertiary"
      force-show
    >
      <span :class="b('info-list-label')">{{$t('accountInfo.noComment')}}</span>
    </uiCollapse>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { uiCollapse } from '@/components/ui/collapse';
import { UiCollapseView } from '@/components/ui/collapse/model';
import { useStyle } from '@/utils/style';
import { uiChip } from '@/components/ui/chip';
import { uiTable } from '@/components/ui/table';
import { translate } from '@/utils/i18n.ts';
import { products } from '@/pages/administration/order-list/item/payment-data/model';
import { UiTableColumn, UiTableViews } from '@/components/ui/table/model';
import { formInput } from '@/components/form/input';
import { uiIcon } from '@/components/ui/icon';
import { useStatusToastStore } from '@/features/base/status-toast';

const toastStore = useStatusToastStore();
const paymentLink = ref('https://yakassa.retailcrm.pro/pay/BfX242');

const tableColumns:Array<UiTableColumn> = [
  { label: '', field: 'number', renderField: (row, index) => index + 1, width: '25px', align: 'right' },
  { label: translate('accountInfo.name'), field: 'name', width: '450px' },
  { label: translate('accountInfo.price'), field: 'price', align: 'right' },
  { label: translate('accountInfo.count'), field: 'count', align: 'right' },
  { label: translate('accountInfo.discount'), field: 'discount', align: 'right' },
  { label: translate('accountInfo.sum'), field: 'sum', align: 'right' },
];

const copyPaymentLink = async () => {
  try {
    await navigator.clipboard.writeText(paymentLink.value);
    toastStore.addToast({ title: translate('accountInfo.linkCopied') });
  } catch (error) {
    toastStore.addToast({ title: translate('accountInfo.linkNotCopied'), isError: true });
  }
};

const { b } = useStyle('payment-account-info');
</script>

<style lang="scss" scoped>
$block: payment-account-info;

.#{$block} {
  &__collapse {
    width: 100%;
    margin-bottom: 20px;
  }

  &__final-block {
    display: flex;
    gap: 24px;
    flex-direction: column;

    @media (min-width: 1023px) {
      flex-direction: row;
    }
  }

  &__collapse-payment {
    flex: 2;
  }

  &__collapse-comment {
    flex: 1;
  }

  &__info-list {
    list-style-type: none;
    padding: 0;
    margin: 0;
  }

  &__info-list-item {
    display: flex;
    gap: 60px;
    width: 100%;
    align-items: flex-start;
    margin-bottom: 24px;

    &:last-child {
      margin: 0;
    }
  }

  &__info-list-label {
    @include font16;
    line-height: 24px;
    flex: 1;
    color: color(secondary-gray-4);
    flex-shrink: 0;
    min-width: 112px;
  }

  &__info-list-value {
    @include fontSemi16;
    line-height: 24px;
    flex: 4;
  }

  &__info-list-description {
    @include font14;
    line-height: 22px;
    display: block;
  }

  &__bolder {
    @include fontBold20;
    line-height: 28px;
  }

  &__table-subtotal-list-item,
  &__table-total-list-item {
    display: flex;
    justify-content: flex-end;
    text-align: right;
    gap: 16px;
  }

  &__table-footer-container {
    position: relative;
    display: flex;
    justify-content: flex-end;
    margin-top: 20px;
  }

  &__table-total-list {
    position: relative;
    right: 20px;
    width: 252px;
  }

  &__subtotal-label {
    @include font14;
    line-height: 22px;
  }

  &__subtotal-value,
  &__total-value {
    width: 56px;
  }

  &__subtotal-value {
    @include font16;
    line-height: 24px;
  }

  &__total-label {
    @include fontBold14;
    line-height: 24px;
    text-transform: uppercase;
  }

  &__total-value {
    @include fontBold16;
    line-height: 24px;
  }

  &__table-subtotal-list-item {
    margin-bottom: 10px;
  }

  &__table-total-list-item {
    border-top: 1px solid color(gray-30);
    padding: 6px 0;
    margin-bottom: 16px;
  }

  &__input-payment-link {
    width: calc(100% - 36px);
  }

  &__info-list-label-small {
    @include font14;
    line-height: 22px;
    color: color(secondary-gray-4);
    margin-bottom: 4px;
  }

  &__info-list-input {
    display: flex;
    gap: 8px;
    align-items: center;
  }

  &__duplicate-icon {
    color: color(primary-blue);
    cursor: pointer;

    @include hover {
      opacity: 0.7;
    }
  }
}
</style>
