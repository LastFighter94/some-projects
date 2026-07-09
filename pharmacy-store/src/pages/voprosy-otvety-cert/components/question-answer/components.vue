<template>
  <div :class="b(true)">
    <h1 :class="b('title')">{{ getTitle }}</h1>
    <div :class="b('content')">
      <div
        v-for="item in questionsAnswersData"
        :key="item.id"
        :class="b('item')"
      >
        <h2 :class="b('question')">{{ item.question }}</h2>
        <p v-if="item.hasLink" :class="b('answer')" v-html="item.answer" />
        <p v-else :class="b('answer')" v-text="item.answer" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import {
  questionsAnswersData366,
  questionsAnswersDataGz,
} from '@/pages/certificates/model';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const questionsAnswersData = isDefaultTheme
  ? questionsAnswersData366
  : questionsAnswersDataGz;

const getTitle = isDefaultTheme
  ? 'Cпрашиваете? Отвечаем.'
  : 'Вопросы и ответы по сертификатам интернет-аптеки Горздрав';

const { b } = useStyle('question-answer');
</script>

<style scoped lang="scss">
$block: 'question-answer';
.#{$block} {
  padding: 0 15px;
  margin: 15px 0 50px 0;

  @include tablet {
    padding: 33px 48px;
    margin: 0 0 50px 0;
  }
}

.link {
  text-decoration: none;
  color: color(primary);
  font-size: 14px;
  font-weight: normal;
  line-height: 19px;

  @include hover {
    color: color(secondary);
  }

  @include tablet {
    font-size: 18px;
    line-height: 24px;
  }
}
.#{$block}--theme--366 {
  .#{$block} {
    &__title {
      color: #0a54a0;
      font-size: 27px;
      font-weight: 700;
      line-height: 36px;
      margin-bottom: 15px;
    }

    &__question {
      color: #0a54a0;
      padding: 22px 0 21px;
      font-size: 18px;
      line-height: 24px;
      font-weight: 500;
    }

    &__answer {
      margin-bottom: 13px;
      color: #7a7a7a;
      line-height: 24px;
    }

    &__item {
      border-bottom: 1px solid #e6e6e6;
    }
  }
}
.#{$block}--theme--gz {
  .#{$block} {
    &__title {
      @include fontH4Regular;
      line-height: 30px;
      margin-top: 11px;

      @include tablet {
        @include fontMed34;
        font-weight: 400;
        line-height: 30px;
        margin: 5px 0 10px;
      }
    }

    &__question {
      @include fontBoldH5;
      line-height: 20px;
      margin: 15px 0 10px;

      @include tablet {
        margin: 20px 0 10px;
      }
    }

    &__answer {
      @include fontCapture;
      line-height: 19px;

      @include tablet {
        @include fontRegular15;
        line-height: 22px;
      }

      @include desktop {
        @include fontRegular;
      }
    }
  }
}
</style>
