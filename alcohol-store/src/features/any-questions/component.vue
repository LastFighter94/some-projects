<template>
  <div :class="b()">
    <div :class="b('desktop-vectors')">
      <img :class="b('vector')" :src="Vector" alt="vector" />
      <img :class="b('vector-dots')" :src="VectorDots" alt="vector" />
    </div>

    <div :class="b('mobile-vectors')">
      <img :class="b('vector-small')" :src="VectorMobile" alt="vector" />
      <img :class="b('vector-dots-small')" :src="VectorDots" alt="vector" />
    </div>

    <div :class="b('advertisement-block')">
      <template v-if="isSent">
        <h2>Благодарим за обратную связь, это помогает нам расти!</h2>

        <p>
          Уведомление об ответе на ваш вопрос или пожелание отправим на почту
          <b>{{ email }}</b>
        </p>

        <UiButton
          :size="BtnSizes['52px']"
          name="Задать еще вопрос"
          :class="b('ask-question-again-btn')"
        />
      </template>

      <template v-else>
        <h2>Есть вопросы или предложения?</h2>

        <p>
          Свяжитесь с нами — мы готовы ответить на ваши вопросы и учесть
          пожелания.
        </p>
      </template>
    </div>

    <div v-if="!isSent" :class="b('form')">
      <div :class="b('user-data')">
        <UiInput
          v-model="name"
          :class="b('house')"
          input-type="text"
          label="Имя*"
          :width="'100%'"
          placeholder="Введите имя"
          @update:model-value="name = $event"
        />
        <UiInput
          v-model="email"
          :class="b('home')"
          input-type="email"
          :width="'100%'"
          label="Email"
          placeholder="Введите email"
          @update:model-value="email = $event"
        />
      </div>

      <FormTextarea
        v-model="questionText"
        :class="b('textarea')"
        :rows="12"
        :label="'Ваш вопрос*'"
        placeholder="Введите вопрос"
      />

      <UiButton :size="BtnSizes['52px']" name="Отправить" />

      <p>
        Нажимая кнопку, я даю
        <span>согласие на обработку персональных данных</span>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { UiInput } from '~/shared/ui/ui-input/input';
import { BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import { UiButton } from '~/shared/ui/ui-button/button';
import Vector from '~/assets/images/vector.png';
import VectorMobile from '~/assets/images/vector-mobile.png';
import VectorDots from '~/assets/images/vector-dots.png';
import { useStyle } from '~/shared/lib/style.ts';
import { FormTextarea } from '~/shared/ui/ui-form/textarea';

const isSent = ref<boolean>(false);

const name = ref('');
const email = ref('');
const questionText = ref('');

const { b } = useStyle('events-block');
</script>

<style lang="scss">
$block: 'events-block';

.#{$block} {
  position: relative;
  display: flex;
  padding: 24px 30px;
  font-family: Manrope, serif;
  border-radius: 32px;
  background: color('light-grey');
  flex-direction: column;
  margin: 20px 0 16px 0;
  overflow: hidden;
  justify-content: space-between;
  gap: 10px;

  @include tablet {
    margin-top: 80px;
  }

  &__desktop-vectors {
    display: none;

    @include tablet {
      display: block;
      position: absolute;
      right: -66px;
      top: -15px;
    }
  }

  &__vector {
    position: absolute;
    top: -50px;
    right: 69px;
    max-width: 380px;
    height: 317px;
  }

  &__vector-dots {
    width: 120px;
    height: 110px;
    position: absolute;
    right: 195px;
    top: 90px;
  }

  &__mobile-vectors {
    position: relative;
    height: 0;

    @include tablet {
      display: none;
    }
  }

  &__vector-small {
    position: absolute;
    max-height: 343px;
    width: 113px;
    top: -28px;
    right: -30px;
  }

  &__vector-dots-small {
    position: relative;
    top: 223px;
    right: -272px;
    width: 64px;
    height: 60px;
  }

  &__advertisement-block {
    display: flex;
    gap: 16px;
    flex-direction: column;

    @include desktop {
      min-width: 550px;
    }

    @include over-desktop {
      min-width: 600px;
    }

    > h2 {
      font-family: Manrope, serif;
      color: color('text-pr');
      font-size: 24px;
      font-style: normal;
      font-weight: 700;
      line-height: 120%; /* 28.8px */

      @include tablet {
        font-size: 36px;
        font-style: normal;
        font-weight: 700;
        line-height: 130%; /* 46.8px */
      }
    }

    > p {
      color: color('dark-grey');
      font-size: 16px;
      font-style: normal;
      font-weight: 500;
      line-height: 140%; /* 22.4px */
      letter-spacing: 0.16px;

      @include desktop {
        max-width: 400px;
      }
    }
  }

  &__form {
    display: flex;
    flex-direction: column;
    gap: 16px;

    @include over-desktop {
      min-width: 600px;
    }

    > p {
      font-size: 14px;
      font-style: normal;
      font-weight: 600;
      line-height: 130%;
      color: color('dark-secondary-grey');

      > span {
        color: color('amethyst-purple');
      }
    }
  }

  &__user-data {
    display: flex;
    flex-direction: column;
    gap: 12px;

    @include tablet {
      flex-direction: row;
    }
  }

  @include tablet {
    flex-direction: row;
    margin: 80px 0 16px 0;
    padding: 50px;
  }

  &__ask-question-again-btn {
    width: 201px;
  }
}
</style>
