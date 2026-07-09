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
      <h2>Будьте в курсе событий</h2>

      <p>
        Подпишитесь сейчас и получайте актуальную информацию о новинках и акциях
      </p>
    </div>

    <div :class="b('subscript')">
      <div :class="b('enter-email')">
        <UiInput
          v-model="searchInput"
          :input-type="'email'"
          label="Email"
          :width="'100%'"
          :placeholder="'Введите свой email'"
          :class="b('enter-email-input')"
        />

        <UiButton :size="BtnSizes['52px']" name="Подписаться" />
      </div>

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

const searchInput = ref('');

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
    max-width: 455px;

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
    }
  }

  &__subscript {
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: 16px;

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

  &__enter-email {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 10px;

    @include tablet {
      align-items: end;
      flex-direction: row;
    }
  }
  &__enter-email-input {
    flex-grow: 1;
    min-width: 0; /* чтобы корректно сжиматься при необходимости */
  }

  @include tablet {
    flex-direction: row;
    margin: 80px 0 16px 0;
    padding: 50px;
  }
}
</style>
