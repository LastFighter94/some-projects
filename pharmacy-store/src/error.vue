<template>
  <NuxtLayout hidden-seo-block>
    <div v-if="error?.statusCode" :class="b(true)">
      <div v-if="errorsList[error.statusCode]" :class="b('container')">
        <div v-if="isGzTheme" :class="b('error-icon')">
          <UiIcon
            v-if="Object.keys(errorsList).includes(error.statusCode.toString())"
            :name="
              IconName[
                errorsList[error.statusCode.toString()]
                  .icon as keyof typeof IconName
              ]
            "
            width="270"
            height="100"
            type="solid"
            is-filled
          />
        </div>
        <div v-else :class="b('status-code')">
          {{ error.statusCode }}
        </div>

        <h2 :class="b('title')">
          {{ errorsList[error.statusCode.toString()].title }}
        </h2>
        <p :class="b('description')">
          {{ errorsList[error.statusCode.toString()].desc }}
        </p>
      </div>

      <div v-else>
        <h2 :class="b('title')">{{ error.statusCode }}</h2>
        <p :class="b('description')">{{ $t('error.someGoneWrong') }}</p>
      </div>
      <FormButton :class="b('button')" @click="routeToMainPage">
        {{ $t('common.goMain') }}
      </FormButton>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { useRuntimeConfig, navigateTo } from 'nuxt/app';
import { routerPath } from '@/router';
import { useStyle } from '@/shared/lib/style';
import { FormButton } from '@/shared/ui/form/button';
import { IconName, UiIcon } from '@/shared/ui/icon';

const error = useError() as Object as { statusCode: keyof typeof errorsList };
const { t } = useI18n();
const {
  public: { isGzTheme },
} = useRuntimeConfig();

interface ErrorList {
  [key: string]: {
    title: string;
    desc: string;
    icon: string;
  };
}

const errorsList: ErrorList = {
  '404': {
    title: t('error.pageNotFound'),
    desc: t('error.maybeWrongLink'),
    icon: 'ICON_404',
  },
  '500': {
    title: t('error.someGoneWrong'),
    desc: t('error.errorTryReload'),
    icon: 'ICON_500',
  },
};

const routeToMainPage = () => {
  navigateTo(routerPath.index());
};

const { b } = useStyle('error-layout');
</script>

<style scoped lang="scss">
$block: 'error-layout';

.#{$block} {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 10%;

  &__container {
    width: 395px;
  }

  &__status-code {
    @include fontLargeH1Title;
    color: color(grey-nobel);
    text-align: center;
  }

  &__title {
    @include fontH2;
    text-align: center;
    margin-bottom: 16px;

    @include tablet {
      @include fontH1;
    }
  }

  &__description {
    @include fontCapture;
    text-align: center;
    margin-bottom: 16px;
    padding: 0 12%;
    color: color(grey-dim);

    @include tablet {
      @include fontMedRegular;
      padding: 0;
    }
  }

  &__error-icon {
    display: flex;
    justify-content: center;
    margin-bottom: 32px;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__button {
      @include fontSemiBoldRegular;
      line-height: 24px;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__button {
      margin-bottom: 60px;
      width: 86%;

      @include small-tablet {
        width: 426px;
      }
    }
  }
}
</style>
