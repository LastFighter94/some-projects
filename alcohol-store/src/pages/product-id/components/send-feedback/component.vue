<template>
  <div :class="b()">
    <template v-if="!isFeedbackSent">
      <h1 :class="b('title')">Оставить отзыв о товаре</h1>

      <div :class="b('stars')">
        <SvgIcon
          v-for="index in maxRating"
          :key="index"
          name="star20"
          width="32"
          height="32"
          :class="b('icon-star', { active: index < currentRating })"
          role="button"
          tabindex="0"
          @click="setRating(index + 1)"
        />
      </div>

      <div :class="b('feedback-inputs')">
        <UiInput
          :model-value="form.name"
          input-type="text"
          label="Имя*"
          placeholder="Введите имя"
          :error="error"
          :preset="!!form.name"
          autocomplete="on"
        />

        <UiInput
          :model-value="form.secondName"
          input-type="text"
          label="Фамилия*"
          placeholder="Введите фамилию"
          :error="error"
          :preset="!!form.secondName"
          autocomplete="on"
          :width="'100%'"
        />

        <div :class="b('textarea-block')">
          <p :class="b('text')">Комментарий*</p>
          <FormTextarea
            id="feedback-comment"
            v-model="comment"
            placeholder="Напишите свое мнение"
            :error-text="commentError"
            @blur="validateComment"
            @focus="commentError = ''"
          />
        </div>
      </div>

      <div v-if="!isWithoutImageUpload" :class="b('upload-photo')">
        <SvgIcon :class="b('icon')" name="upload" />
        <div :class="b('wrapper')">
          <p :class="b('wrapper-top')">Выберите фото или перетащите его сюда</p>
          <p :class="b('wrapper-top-mobile')">Выберите фото</p>
          <p :class="b('wrapper-center')">Можно выбрать не более 10 файлов</p>
          <p :class="b('wrapper-bottom')">Формат: jpeg,.png</p>
        </div>
      </div>

      <div :class="b('button-container')">
        <UiButton
          :class="b('button')"
          :size="BtnSizes.ExpendsWithHeight"
          name="Отправить отзыв"
          @click="(onSubmit(), toggleIsFeedbackSent())"
        />
      </div>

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
      <div :class="b('successfully-submitted')">
        <h1 :class="b('title')">Отзыв успешно отправлен</h1>
        <p :class="b('successfully-submitted-text')">
          Спасибо за ваш отзыв! Он появится на сайте после модерации
        </p>
        <div :class="b('image-container')">
          <img :class="b('image')" :src="FeedbackSentImage" alt="image" />
        </div>
        <UiButton
          :class="b('successfully-submitted-button')"
          :size="BtnSizes.ExpendsWithHeight"
          name="Продолжить покупки"
        />
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import { SvgIcon } from '~/shared/ui/svg';
import { FormTextarea } from '~/shared/ui/ui-form/textarea';
import FeedbackSentImage from '~/assets/images/product/feedback-sent.png';
import { useStyle } from '~/shared/lib/style';
import { UiInput } from '~/shared/ui/ui-input/input';

defineProps<{
  isWithoutImageUpload?: boolean;
}>();

const isFeedbackSent = ref(false);
const maxRating = 5;
const currentRating = ref(0);
const error = ref('');

const comment = ref('');
const commentError = ref('');

function setRating(value: number) {
  currentRating.value = value;
}

function toggleIsFeedbackSent() {
  isFeedbackSent.value = !isFeedbackSent.value;
}

function validateComment() {
  commentError.value = comment.value.trim().length ? '' : 'Введите комментарий';
}

function onSubmit() {
  validateComment();
}

const { b } = useStyle('send-feedback');

const form = reactive({
  secondName: '',
  name: '',
});
</script>

<style scoped lang="scss">
$block: 'send-feedback';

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

  &__stars {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 16px 24px;
    border-radius: 16px;
    background-color: color(ghost-lavender);
    margin-top: 16px;

    @include tablet {
      margin-top: 20px;
    }
  }

  &__feedback-inputs {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 12px;
  }

  &__icon-star {
    color: color(low-violet);
    cursor: pointer;
    transition: color 0.2s;

    &--active {
      color: color(amethyst-purple);
    }
  }

  &__text,
  &__successfully-submitted-text {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
  }

  &__upload-photo {
    display: flex;
    gap: 12px;
    width: 100%;
    padding: 16px;
    border-radius: 16px;
    border: 1px dashed color(amethyst-purple);
    background-color: color(soft-violet);
    margin-top: 12px;
  }

  &__wrapper {
    &-top,
    &-top-mobile {
      color: color(amethyst-purple);
      font-size: 14px;
      font-weight: 600;
      line-height: 130%;

      @include tablet {
        font-size: 16px;
        line-height: 140%;
      }
    }

    &-top {
      display: none;

      @include tablet {
        display: block;
      }
    }

    &-top-mobile {
      @include tablet {
        display: none;
      }
    }

    &-center,
    &-bottom {
      color: color(text-sc-two);
      font-size: 14px;
      font-weight: 500;
      line-height: 130%;
    }

    &-bottom {
      color: color(dark-grey);
    }
  }

  &__button-container {
    margin-top: 20px;

    @include tablet {
      margin-top: 16px;
    }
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

  &__image-container {
    display: flex;
    justify-content: center;
    margin-top: 30px;

    @include tablet {
      margin-top: 12px;
    }
  }

  &__image {
    max-width: 300px;
    min-height: 277px;

    @include tablet {
      max-width: 351px;
    }
  }

  &__successfully-submitted-text {
    margin-top: 8px;

    @include tablet {
      margin-top: 12px;
      max-width: 340px;
    }
  }

  &__successfully-submitted-button {
    margin-top: 34px;

    @include tablet {
      margin-top: 16px;
    }
  }
}
</style>
