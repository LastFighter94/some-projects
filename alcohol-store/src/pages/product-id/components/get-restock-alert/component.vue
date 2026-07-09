<template>
  <div :class="b()">
    <template v-if="!isFeedbackSent">
      <h1 :class="b('title')">Узнать о поступлении</h1>
      <p :class="b('sub-title')">
        Оставьте email и мы сообщим о поступлении товара
      </p>

      <div :class="b('card')">
        <img :class="b('image')" :src="imageUrl" alt="image" />
        <div :class="b('info')">
          <p :class="b('info-title')">
            Вино розовое полусухое Sun Goddess Pinot Grigio Ramato 2021 г.
          </p>

          <div :class="b('tabs')">
            <div :class="b('sizes')">
              <UiTabCatalog
                v-for="sizes in currentSizeData"
                :key="sizes.id"
                :text="sizes.label"
                variant="catalog-tab"
                :selected="selectedSizeId === sizes.id"
                @update:selected="(value) => onSelectSize(sizes.id, value)"
              />
              <span
                v-if="sizesData.length > 4 && !isCountClicked"
                :class="b('count')"
                @click="isCountClicked = true"
              >
                + {{ sizesData.length - 4 }}
              </span>
            </div>
            <div :class="b('years')">
              <UiTabCatalog
                v-for="years in yearsData"
                :key="years.id"
                :text="years.label"
                variant="catalog-tab"
                :selected="selectedYearId === years.id"
                @update:selected="(value) => onSelectYear(years.id, value)"
              />
            </div>
          </div>
        </div>
      </div>

      <div :class="b('email')">
        <UiInput
          width="100%"
          :model-value="emailValue"
          input-type="email"
          label="Email"
          placeholder="Введите email"
          :error="emailError"
          :success="!!emailValue && !emailError"
          @update:model-value="
            (v) => {
              emailValue = String(v);
              if (emailError) validateEmail();
            }
          "
        />
      </div>

      <UiButton
        :class="b('button')"
        :size="BtnSizes.Expends"
        name="В список ожидания"
        @click="(onSubmit(), toggleIsFeedbackSent())"
      />

      <div :class="b('accept')">
        <p :class="b('accept-text')">
          Нажимая кнопку, я даю
          <span :class="b('accept-text-color')">
            согласие на обработку персональных данных
          </span>
        </p>
      </div>
    </template>

    <template v-else>
      <ModalFinishedAlert
        title="Товар в списке ожидания"
        button-name="Продолжить покупки"
        text="Сообщим о поступлении товара на почту"
        email="example@email.com"
        :image-url="WaitlistedImage"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import { UiTabCatalog } from '~/shared/ui/tab-catalog';
import { ModalFinishedAlert } from '~/features/modal-finished-alert';
import WaitlistedImage from '~/assets/images/product/waitlisted.png';
import { UiInput } from '~/shared/ui/ui-input/input';
import { useStyle } from '~/shared/lib/style';

defineProps<{
  imageUrl: string;
}>();

const isFeedbackSent = ref(false);
const isCountClicked = ref(false);

const emailValue = ref('');
const emailError = ref('');

const selectedYearId = ref<number | null>(null);
const selectedSizeId = ref<number | null>(null);

function toggleIsFeedbackSent() {
  isFeedbackSent.value = !isFeedbackSent.value;
}

function validateEmail() {
  const value = emailValue.value.trim();

  if (!value) {
    emailError.value = 'Введите email';
    return false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

  if (!emailPattern.test(value)) {
    emailError.value = 'Введите корректный email';
    return false;
  }

  emailError.value = '';
  return true;
}

function onSubmit() {
  const ok = validateEmail();
  if (!ok) return;

  isFeedbackSent.value = true;
}

const currentSizeData = computed(() => {
  return isCountClicked.value ? sizesData : sizesData.slice(0, 4);
});

const sizesData = [
  { id: 0, label: '350 мл' },
  { id: 1, label: '375 мл' },
  { id: 2, label: '0,5 л' },
  { id: 3, label: '0,6 л' },
  { id: 4, label: '0,7 л' },
  { id: 5, label: '0,9 л' },
];

const yearsData = [
  { id: 0, label: '2021' },
  { id: 1, label: '2022' },
  { id: 2, label: '2023' },
  { id: 3, label: '2024' },
];

function onSelectSize(id: number, value: boolean) {
  if (value) {
    selectedSizeId.value = id;
    return;
  }
  selectedSizeId.value =
    selectedSizeId.value === id ? null : selectedSizeId.value;
}

function onSelectYear(id: number, value: boolean) {
  if (value) {
    selectedYearId.value = id;
    return;
  }
  if (selectedYearId.value === id) selectedYearId.value = null;
}

const { b } = useStyle('get-restock-alert');
</script>

<style scoped lang="scss">
$block: 'get-restock-alert';

.#{$block} {
  &__title {
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;

    @include tablet {
      font-size: 24px;
      font-weight: 700;
    }
  }

  &__sub-title {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;
    margin-top: 12px;

    @include tablet {
      font-size: 16px;
      margin-top: 8px;
    }
  }

  &__card {
    display: flex;
    flex-direction: column;
    margin-top: 16px;

    @include tablet {
      margin-top: 12px;
    }
  }

  &__email {
    margin-top: 12px;
    border-radius: 16px;
    padding: 16px 24px;

    @include tablet {
      padding: 16px;
    }
  }

  &__image {
    max-width: 68px;
    max-height: 102px;
    object-fit: cover;
  }

  &__info {
    display: flex;
    flex-direction: column;
    gap: 12px;

    &-title {
      color: color(dark-violet);
      font-size: 12px;
      font-weight: 600;
      line-height: 130%;

      @include tablet {
        font-size: 16px;
        line-height: 140%;
      }
    }
  }

  &__tabs {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  &__sizes,
  &__years {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
  }

  &__count {
    padding: 6px 7px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50px;
    background-color: color(white-tab);
    color: color(shadow-plum);
    font-size: 12px;
    font-weight: 500;
    line-height: 130%;
    cursor: pointer;
    transition: background-color 0.3s;

    @include hover {
      background-color: color(ice-moon);
    }
  }

  &__button {
    margin-top: 16px;
  }

  &__accept {
    margin-top: 12px;

    &-text,
    &-text-color {
      color: color(dark-secondary-grey);
      font-size: 14px;
      font-weight: 500;
      line-height: 130%;
      transition: color 0.2s;
    }

    &-text-color {
      color: color(amethyst-purple);

      @include hover {
        color: color(bluebell);
      }
    }
  }
}
</style>
