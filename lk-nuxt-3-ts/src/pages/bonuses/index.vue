<template>
  <div :class="b()">
    <template v-if="isBonusesApplied">
      <div :class="b('bonuses-applied-wrapper')">
        <BigNotesUiLogic
          title="Бонусы применены"
          description="Бонусы будут учтены в следующем платеже"
        >
          <template #media>
            <div :class="b('bonuses-applied-square')" />
          </template>

          <template #action>
            <UiButton
              :color="BtnColors.NoBorderAndNoColor"
              name="На главную"
              @click="goToCatalog"
            />
          </template>
        </BigNotesUiLogic>
      </div>
    </template>

    <template v-else>
      <PageHeaderSection :name="'Бонусы'" />

      <div :class="b('content')">
        <div :class="b('left-or-top')">
          <div :class="b('block-wrapper', { 'gap-big': true })">
            <div :class="b('flex-row')">
              <SvgIcon :name="'svgBonuses'" />

              Баланс
            </div>

            <div :class="b('flex-column')">
              <span
                v-if="globalStore.bonusCount === 0"
                :class="b('biggest-text')"
              >
                У вас нет бонусов
              </span>
              <span
                v-if="globalStore.bonusCount !== 0"
                :class="b('biggest-text')"
              >
                У вас {{ getPriceString(globalStore.getBonusCount) }} бонусов
              </span>

              <span :class="b('secondary-text')">
                Бонусы уменьшают сумму следующего платежа. 1 бонус = 1 ₽
              </span>
            </div>
          </div>

          <div :class="b('block-wrapper')">
            <span :class="b('title')"> Промокоды и бонусы </span>

            <UiInput
              v-model="promoCodeStr"
              placeholder="Промокод"
              :error-text="promoCodeStrErrorText"
              :success-text="promoCodeStrSuccessText"
              :success="!!promoCodeStrSuccessText"
              :error="isPromoCodeStrError"
              autocomplete="on"
              :input-type="'text'"
              :with-icon="true"
              :width="'100%'"
              @input="handleSubmitPromoDebounce"
            />
          </div>
        </div>

        <div :class="b('right-or-bottom')">
          <div :class="b('block-wrapper')">
            <UiSpinLoader v-if="isLoading" />

            <template v-else>
              <template v-if="subscriptions.length === 0">
                <span :class="b('title')"> Применить к подписке </span>

                <NoteSubInfo
                  variant="usualNote"
                  text="Бонусы можно использовать только к активной подписке"
                  :button-text="'Перейти в каталог'"
                  @emit-btn-action="goToCatalog"
                />
              </template>

              <template v-else>
                <span :class="b('title')">
                  Выберите подписку для применения бонусов
                </span>

                <div
                  v-for="subscription in subscriptions"
                  :key="subscription.id"
                  :class="
                    b('subscription-wrapper', {
                      active: currentSubscription?.id === subscription.id,
                    })
                  "
                >
                  <RentItemMainInfo
                    :subscription="subscription"
                    :is-rent="!!currentSubscription?.tarif.requiredPeriod"
                    @click="currentSubscription = subscription"
                  />
                </div>

                <UiButton
                  :disabled="
                    currentSubscription?.id === 0 || !currentSubscription
                  "
                  :color="BtnColors.Primary"
                  :name="'Использовать бонусы'"
                  @click="setBonus"
                />
              </template>
            </template>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts" async>
import debounce from 'lodash/debounce';
import { PageHeaderSection } from '~/features/page-header-section';
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';
import { UiInput } from '~/shared/ui/input';
import { NoteSubInfo } from '~/features/note-sub-info';
import { routerName } from '~/router/model.ts';
import { type ApiResponse } from '~/app/api';
import {
  type Subscription,
  type SubscriptionInfoResponse,
} from '~/entities/subscription/model';
import { subscriptionApi } from '~/entities/subscription';
import { useGlobalStore } from '~/entities/stores/globStore/store.ts';
import { BtnColors } from '~/shared/ui/button/model.ts';
import { UiButton } from '~/shared/ui/button';
import { RentItemMainInfo } from '~/features/rent-item/components/main-info';
import { UiSpinLoader } from '~/shared/ui/spin-loader';
import { BigNotesUiLogic } from '~/features/big-notes-ui-logic';
import { bonusesApi } from '~/entities/bonuses';
import {
  type BonusRechargePayload,
  type BonusSubscription,
} from '~/entities/bonuses/model';
import { getPriceString } from '~/shared/lib/glob-functions.ts';

const { b } = useStyle('bonuses-page-block');

const promoCodeStr = ref('');

const isBonusesApplied = ref<boolean>(false);

const isPromoCodeStrError = ref<boolean>(false);
const promoCodeStrErrorText = ref<string>('');
const promoCodeStrSuccessText = ref<string>('');

const currentSubscription = ref<Subscription>();

const isLoading = ref<boolean>(false);
const subscriptions = shallowRef<Subscription[]>([]);
const globalStore = useGlobalStore();

const router = useRouter();

const goToCatalog = async () => {
  await router.push({
    name: routerName.CATALOG,
  });
};

onMounted(async () => {
  try {
    isLoading.value = true;

    const data: ApiResponse<SubscriptionInfoResponse> =
      await subscriptionApi.getSubscriptionInfo();

    if (data.error === 'none') {
      const activeSubscriptions = data.subscriptions.filter(
        ({ status }) => status === 4,
      );
      globalStore.setSubscriptionsCount(activeSubscriptions.length);

      subscriptions.value = activeSubscriptions;
    }
  } catch (e) {
    console.error(e);
  }

  isLoading.value = false;
});

const setBonus = async () => {
  try {
    const payload: BonusSubscription = {
      ID: currentSubscription.value?.id ?? 0,
      bonus: 0,
    };

    await bonusesApi.bonusSubscription(payload);
  } catch (error: any) {
    console.log('Catch error:', error);

    // если это axios ошибка
    const apiError = error?.response?.data;

    if (apiError?.error) {
      console.log('API error from catch:', apiError.error);
    }
  }
};

const handleSubmitPromoDebounce = debounce(async () => {
  await handleSubmitPromo();
}, 1000); // 1000ms delay

const handleSubmitPromo = async () => {
  try {
    if (!promoCodeStr.value) {
      return;
    }

    const payload: BonusRechargePayload = {
      promo: promoCodeStr.value,
    };

    const { description, bonus } = await bonusesApi.bonusRecharge(payload);

    if (!bonus) {
      isPromoCodeStrError.value = true;
      promoCodeStrErrorText.value = description;
      promoCodeStrSuccessText.value = '';
      return;
    }

    isPromoCodeStrError.value = false;
    promoCodeStrErrorText.value = '';
    promoCodeStrSuccessText.value = description;

    globalStore.setBonusCount(bonus);
  } catch (error: any) {
    console.log('Catch error:', error);

    // если это axios ошибка
    const apiError = error?.response?.data;

    if (apiError?.error) {
      console.log('API error from catch:', apiError.error);
    }
  }
};
</script>

<style scoped lang="scss">
$block: 'bonuses-page-block';

.#{$block} {
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 140%; /* 19.6px */
  letter-spacing: 0.12px;
  color: color('base-color');
  height: 100%;

  &__content {
    display: flex;
    gap: 16px;
    flex-direction: column;

    @include desktop {
      flex-direction: row;
    }
  }

  &__left-or-top,
  &__right-or-bottom {
    width: 100%;

    @include desktop {
      width: 50%;
    }
  }

  &__left-or-top {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  &__block-wrapper {
    background-color: color('white');
    padding: 24px;
    border-radius: 24px;
    display: flex;
    flex-direction: column;
    gap: 12px;

    @include desktop {
      gap: 16px;
    }

    &--gap-big {
      gap: 16px;

      @include desktop {
        gap: 24px;
      }
    }
  }

  &__secondary-text {
    color: color('base-secondary');
  }

  &__biggest-text {
    font-family: 'HeadingNow', sans-serif;
    font-size: 20px;
    font-style: normal;
    font-weight: 500;
    line-height: 120%; /* 28.8px */
    letter-spacing: -0.2px;
  }

  &__title {
    font-size: 20px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%; /* 24px */
    letter-spacing: -0.2px;
  }

  &__flex-row {
    display: flex;
    align-items: center;
    gap: 4px;
    line-height: 1; // для центрирования аккуратного - svg сидит чуть ниже чем текст
  }

  &__flex-column {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__subscription-wrapper {
    border: 2px solid color('bg-neutral-subtle');
    border-radius: 24px;
    padding: 16px;

    @include desktop {
      padding: 24px;
    }

    &--active {
      border-color: color('border-base-negative');
    }
  }

  &__bonuses-applied-wrapper {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
  }

  &__bonuses-applied-square {
    background-color: color('bg-neutral-muted');
    display: block;
    border-radius: 24px;
    height: 240px;
    width: 240px;

    @include tablet {
      height: 380px;
      width: 380px;
    }
  }
}
</style>
