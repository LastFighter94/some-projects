<template>
  <div :class="b(true, { padding: !isSmallButton, page: route.name })">
    <p v-if="selectedPrice" :class="b('out-of-stock-price')">
      {{ $t('product.card.price') }}:
      <span :class="b('out-of-stock-bold')">{{ selectedPrice?.price }} ₽</span>
    </p>
    <div
      v-if="renderSeoBlock"
      :class="b('out-info')"
      itemprop="offers"
      itemscope
      itemtype="http://schema.org/Offer"
    >
      <img
        :src="ImageOutOfStock"
        :class="b('img')"
        alt="product-out-of-stock"
        loading="lazy"
      />
      <div :class="b('out-text')">Нет в наличии</div>

      <link itemprop="url" :href="getMetaUrl(pageUrl)" />
      <meta itemprop="price" :content="String(selectedPrice?.price || 0)" />
      <meta itemprop="priceCurrency" content="RUB" />
      <meta itemprop="availability" content="https://schema.org/OutOfStock" />
    </div>

    <div v-else :class="b('out-info')">
      <img
        :src="ImageOutOfStock"
        :class="b('img')"
        alt="product-out-of-stock"
        loading="lazy"
      />
      <div :class="b('out-text')">Нет в наличии</div>
    </div>

    <div :class="b('action-button', { fixed: !isSmallButton })">
      <FormButton
        :size="isSmallButton ? ButtonSize.MEDIUM : ButtonSize.LARGE"
        :class="b('button')"
        @click="openModal"
      >
        Сообщить о поступлении
      </FormButton>
    </div>

    <ModalDialog
      v-model:show="isShowModal"
      max-width="350px"
      :container-class-name="b('out-of-stock-modal', true)"
    >
      <template #content>
        <div :class="b('out-of-stock-message')">
          <div v-if="isSended" :class="b('success-block')">
            <img
              :src="ImageEmailSended"
              :class="b('email-img')"
              alt="product-out-of-stock"
              loading="lazy"
            />

            <div :class="b('thnx-text')">Спасибо!</div>

            <div :class="b('thnx-desc')">Сообщим о поступлении</div>
          </div>
          <div v-else>
            <div :class="b('modal-title')">Сообщить о поступлении</div>

            <FormInput
              v-model:value="userEmail"
              placeholder="Email"
              type="email"
              :show-icon-clear="false"
              :is-flat-bottom="false"
              :is-flat-right="false"
              :default-font-size="true"
              label-color="#666666"
              :is-valid="isValidEmail"
              :error-message="isValidEmail ? '' : emailErrorMessage"
            />

            <button
              :disabled="!canSubmit"
              type="button"
              :class="b('submit-button', { disabled: !canSubmit })"
              @click="submitClicked"
            >
              Подтвердить
            </button>

            <FormCheckbox v-model:value="isAgree" :class="b('modal-checkbox')">
              <div :class="b('agree-label')">
                Я даю свое согласие на обработку <br />
                персональных данных и принимаю условия
                <br />
                <NuxtLink
                  :to="routerPath.privacyPolicy()"
                  :class="b('personal-link')"
                >
                  Пользовательского соглашения
                </NuxtLink>
              </div>
            </FormCheckbox>
          </div>
        </div>
      </template>
    </ModalDialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, PropType } from 'vue';
import { useRequestURL } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style.ts';
import ImageOutOfStock from '@/static/images/product-out-of-stock.png';
import ImageEmailSended from '@/static/images/email-sended.png';
import { ButtonSize, FormButton } from '@/shared/ui/form/button';
import { ModalDialog } from '@/shared/ui/modal/dialog';
import { FormInput } from '@/shared/ui/form/input';
import { FormCheckbox } from '@/shared/ui/form/checkbox';
import { routerPath } from '@/router';
import { useMindbox } from '@/shared/services/mindbox.ts';
import { ProductPriceDto } from '@/entities/product';
import { getMetaUrl } from '@/shared/config/seo.ts';

const { b } = useStyle('product-out-of-stock');
const mindbox = useMindbox();
const pageUrl = useRequestURL();
const props = defineProps({
  productArticle: {
    type: String,
    default: '',
  },
  selectedPrice: {
    type: Object as PropType<ProductPriceDto | null>,
    default: () => null,
  },
  isSmallButton: {
    type: Boolean,
    default: false,
  },
  renderSeoBlock: {
    type: Boolean,
    default: true,
  },
});

const isShowModal = ref(false);
const isAgree = ref(true);
const userEmail = ref('');
const emailErrorMessage = ref('');
const isSended = ref(false);
const route = useRoute();

const isValidEmail = computed(() => {
  if (!userEmail.value) {
    return false;
  }

  return Boolean(
    userEmail.value.match(/^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/),
  );
});

const canSubmit = computed(() => {
  return isAgree.value && Boolean(userEmail.value);
});

function openModal() {
  isAgree.value = true;
  userEmail.value = '';
  emailErrorMessage.value = '';
  isShowModal.value = true;
}

function submitClicked() {
  emailErrorMessage.value = '';

  if (!isValidEmail.value) {
    emailErrorMessage.value = 'Не корректный email';
    return;
  }

  mindbox.outOfStock(props.productArticle, userEmail.value);
  isSended.value = true;
}
</script>

<style scoped lang="scss">
$block: product-out-of-stock;

.#{$block} {
  &__out-info {
    display: grid;
    grid-template-columns: 15px 1fr;
    grid-column-gap: 8px;
    align-items: center;

    @include small-desktop {
      grid-column-gap: 10px;
      padding-bottom: 20px;
    }
  }

  &__out-of-stock-message {
    padding: 0 10px 10px 10px;
  }

  &__img {
    display: block;
    width: 15px;

    @include small-desktop {
      width: 18px;
    }
  }

  &__success-block {
    text-align: center;
  }

  &__thnx-text {
    font-size: 21px;
    line-height: 1.4;
    font-weight: 700;
    margin-top: 13px;
  }

  &__thnx-desc {
    font-size: 16px;
    line-height: 1.4;
    font-weight: 400;
    margin-top: 4px;
    margin-bottom: 70px;
  }

  &__email-img {
    width: 60px;
    margin: 0 auto;
    text-align: center;
  }

  &__out-text {
    @include fontCapture(16px);
    text-align: left;

    @include small-desktop {
      @include fontCapture(20px);
    }
  }

  &__button {
    width: 100%;
  }

  &__modal-title {
    font-size: 21px;
    line-height: 1.4;
    font-weight: 700;
    margin-bottom: 27px;
  }

  &__submit-button {
    width: 100%;
    height: 40px;
    border: none;
    border-radius: 10px;
    outline: none;
    font-size: 15px;
    line-height: 1;
    font-weight: 400;
    margin-top: 10px;
    color: white;
    cursor: pointer;
    transition: background 0.3s;

    &--disabled {
      pointer-events: none;
      background-color: #aeaeae !important;
    }
  }

  &__agree-label {
    display: block;
    font-weight: 400;
    font-size: 11px;
    line-height: 1.2;
  }

  &__modal-checkbox {
    margin-top: 10px;
  }

  &__action-button {
    display: block;

    &--fixed {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: white;
      padding: 12px;
      box-shadow: 6px -2px 8px 0 rgba(0, 0, 0, 0.1);
      z-index: 29;

      @include tablet {
        position: static;
        padding: 0;
        box-shadow: none;
      }
    }
  }
}
.#{$block}--theme--366.#{$block}--page--productId {
  padding: 20px;

  .#{$block} {
    &__button {
      &--admission {
        right: auto;
        top: auto;
      }
    }
  }
}

.#{$block}--theme--366 {
  &--padding {
    padding: 20px 12px 0;

    @include tablet {
      padding: 20px 12px;
    }
  }

  @include small-desktop {
    border-radius: 16px;
    border-bottom: 0;
    width: fit-content;
  }

  .#{$block} {
    &__out-info {
      padding: 17px 0;
      border-bottom: 1px solid color(grey-whisper);
      white-space: nowrap;

      @include small-desktop {
        padding: 5px 0 20px 5px;
        margin-top: 3px;
        border-bottom: unset;
      }
    }

    &__out-text {
      color: color(grey-dim);
    }

    &__out-of-stock-price {
      padding: 27px 0 0;
      border-bottom: 1px solid color(grey-whisper);

      @include small-desktop {
        display: block;
        border-bottom: unset;
      }
    }

    &__submit-button {
      background: #51a3fe;

      @include hover {
        background: color(primary);
      }
    }

    &__personal-link {
      color: #51a3fe;
    }

    &__button {
      &--admission {
        position: relative;
        white-space: nowrap;
        top: 10px;
        right: 0;
        width: 100%;

        @include small-desktop {
          right: 95px;
          width: fit-content;
        }
      }
    }
  }
}

.#{$block}--theme--gz {
  &--padding {
    padding: 10px 12px 0;
    border-bottom: 1px solid color(grey-whisper);

    @include tablet {
      padding: 20px 12px;
      border: 2px solid #f2f2f2;
      max-width: 385px;
      margin-top: 30px;
    }
  }

  @include small-desktop {
    padding: 0;
    border: none;
    max-width: initial;
    margin-top: 0;
  }

  .#{$block} {
    &__out-info {
      padding-bottom: 20px;
    }

    &__out-text {
      color: color(mine-shaft);
    }

    &__out-of-stock-price {
      @include small-desktop {
        display: block;
      }
    }

    &__out-of-stock-bold {
      @include fontH2;
      @include small-desktop {
        @include fontBoldH4;
      }
    }

    &__submit-button {
      background: #98debb;

      @include hover {
        background: #006753;
      }
    }

    &__personal-link {
      color: #98debb;
    }
  }
}
</style>

<style lang="scss">
.product-out-of-stock__out-of-stock-modal {
  &--theme--366 {
    padding: 20px;
    background-color: #b7d5fb !important;
  }

  &--theme--gz {
    padding: 35px 16px;
    background-color: #ecf8ef !important;
  }
}
</style>
