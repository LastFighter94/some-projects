<template>
  <div :class="b(true, { 'without-border': isHomePage })">
    <div :class="b('content')">
      <div :class="b('wrapper')">
        <UiAccordion
          v-for="(item, index) in footerBlockData"
          :key="index"
          :is-default-open="false"
          :icon-is-red="!isDefaultTheme"
          full
          no-collapse-on-desktop
        >
          <template #header>
            <div :class="b('header-title')">
              {{ item.title }}
            </div>
          </template>
          <div :class="b('block')">
            <template v-for="(link, key) in item.links" :key="key">
              <NuxtLink
                v-if="link.href"
                :class="b('block-item')"
                :to="link.href"
              >
                {{ link.name }}
              </NuxtLink>

              <span v-else :class="b('block-item')" @click="link.method">
                {{ link.name }}
              </span>
            </template>
          </div>
        </UiAccordion>
      </div>

      <div :class="b('content-right')">
        <div v-if="!isDefaultTheme" :class="b('web-sites')">
          <a
            href="https://vk.com/gorzdrav"
            target="_blank"
            rel="noopener noreferrer"
            :class="b('web-sites-row')"
          >
            <UiIcon
              :class="b('web-sites-icon')"
              width="28"
              height="28"
              :name="IconName.VK"
            />
            <p :class="b('web-sites-name')">ВКонтакте</p>
          </a>
          <!--          <a-->
          <!--            href="https://t.me/AptekiGorzdrav_bot"-->
          <!--            target="_blank"-->
          <!--            rel="noopener noreferrer"-->
          <!--            :class="b('web-sites-row')"-->
          <!--          >-->
          <!--            <UiIcon-->
          <!--              :class="b('web-sites-icon')"-->
          <!--              width="28"-->
          <!--              height="28"-->
          <!--              :name="IconName.TELEGRAM"-->
          <!--            />-->
          <!--            <p :class="b('web-sites-name')">Телеграм</p>-->
          <!--          </a>-->
        </div>
        <div :class="b('qr-block')">
          <img :src="qrCode" alt="" loading="lazy" />
          <p :class="b('qr-block-text')">
            Наведите камеру на QR-код, чтобы скачать приложение
          </p>
        </div>

        <div :class="b('apps')">
          <NuxtLink
            v-for="(item, i) in socialApplications"
            :key="i"
            :to="item.link"
            target="_blank"
            :class="b('image-block')"
            @click="onSocialLinkClicked"
          >
            <img
              :class="b('apps-image')"
              :src="item.image"
              loading="lazy"
              alt=""
            />
          </NuxtLink>
        </div>
        <div v-if="isDefaultTheme" :class="b('web-sites')">
          <!--          <a-->
          <!--            href="https://t.me/Apteki366_bot"-->
          <!--            target="_blank"-->
          <!--            rel="noopener noreferrer"-->
          <!--            :class="b('web-sites-round')"-->
          <!--          >-->
          <!--            <UiIcon-->
          <!--              :class="b('web-sites-icon')"-->
          <!--              width="24"-->
          <!--              height="24"-->
          <!--              :name="IconName.TELEGRAM"-->
          <!--            />-->
          <!--          </a>-->
          <a
            href="https://vk.com/apteka36i6"
            target="_blank"
            rel="noopener noreferrer"
            :class="b('web-sites-round')"
          >
            <UiIcon
              :class="b('web-sites-icon')"
              width="24"
              height="24"
              :name="IconName.VK"
            />
          </a>
        </div>
      </div>
    </div>
    <div :class="b('text')">
      <p>{{ $t('footer.copyright') }} {{ currentYear }}.</p>
      {{ getText }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig, useRoute } from 'nuxt/app';
import { computed, onMounted, ref } from 'vue';
import { UiAccordion } from '@/shared/ui/accordion';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';
import {
  footerBlockItems366,
  footerBlockItemsGz,
  getFooterText366,
  getFooterTextGz,
  IFooterBlockItem,
} from '@/features/footer/footer-widget/model';
import { useMindbox } from '@/shared/services/mindbox.ts';
import { isPseudoMobile } from '@/shared/lib/browser';
import { SocialApps } from '@/features/footer/model';
import AppStoreMobile from '@/public/footer/global/app-store-mobile.png';
import GooglePlayMobile from '@/public/footer/global/google-play-mobile.png';
import HuaweiMobile from '@/public/footer/global/huawei-mobile.png';
import RuStoreMobile from '@/public/footer/global/ru-store-mobile.png';
import AppStore from '@/public/footer/global/app-store.png';
import RuStore from '@/public/footer/global/ru-store.png';
import GooglePlay from '@/public/footer/global/google-play.png';
import Huawei from '@/public/footer/global/huawei.png';
import { routerName } from '@/router';
import Qr366 from '@/public/footer/366/366-app-qr-footer.jpg';
import QrGZ from '@/public/footer/gz/gz-app-qr-footer.jpg';

const route = useRoute();

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const mindbox = useMindbox();

function onSocialLinkClicked() {
  mindbox.movedToAppstoreGooglePlay();
}
const currentYear = computed(() => {
  return new Date().getFullYear();
});

const qrCode = computed(() => {
  return isDefaultTheme ? Qr366 : QrGZ;
});

const getText = isDefaultTheme ? getFooterText366 : getFooterTextGz;

const socialApplications = ref<SocialApps[]>([]);

const footerBlockData: IFooterBlockItem[] = isDefaultTheme
  ? footerBlockItems366()
  : footerBlockItemsGz();

const isHomePage = computed(() => {
  return route.name === routerName.INDEX && !isDefaultTheme;
});

onMounted(() => {
  socialApplications.value = [
    {
      link: isDefaultTheme
        ? 'https://redirect.appmetrica.yandex.com/serve/892127206401171834?utm_source=desctop&utm_medium=site&utm_campaign=footer_store_button'
        : 'https://redirect.appmetrica.yandex.com/serve/315665387553295812?utm_source=desctop&utm_medium=site&utm_campaign=footer_store_button',
      image: isPseudoMobile() && isDefaultTheme ? AppStoreMobile : AppStore,
    },
    {
      link: isDefaultTheme
        ? 'https://redirect.appmetrica.yandex.com/serve/172848961416077502?utm_source=desctop&utm_medium=site&utm_campaign=footer_store_button'
        : 'https://redirect.appmetrica.yandex.com/serve/459780604150435221?utm_source=desctop&utm_medium=site&utm_campaign=footer_store_button',
      image: isPseudoMobile() && isDefaultTheme ? GooglePlayMobile : GooglePlay,
    },
    {
      link: isDefaultTheme
        ? 'https://redirect.appmetrica.yandex.com/serve/316187179556617025?utm_source=desctop&utm_medium=site&utm_campaign=footer_store_button'
        : 'https://redirect.appmetrica.yandex.com/serve/892126164368260257?utm_source=desctop&utm_medium=site&utm_campaign=footer_store_button',
      image: isPseudoMobile() && isDefaultTheme ? HuaweiMobile : Huawei,
    },
    {
      link: isDefaultTheme
        ? 'https://redirect.appmetrica.yandex.com/serve/316946639161938920?utm_source=desctop&utm_medium=site&utm_campaign=footer_store_button'
        : 'https://redirect.appmetrica.yandex.com/serve/533119424849323650?utm_source=desctop&utm_medium=site&utm_campaign=footer_store_button',
      image: isPseudoMobile() && isDefaultTheme ? RuStoreMobile : RuStore,
    },
  ];
});

const { b } = useStyle('footer-content');
</script>

<style scoped lang="scss">
$block: 'footer-content';

.#{$block} {
  :deep(.ui-accordion__body) {
    padding: 0;
  }
  background: color(alabaster);

  @include tablet {
    flex-direction: column;
    width: 100%;
  }

  &--without-border {
    border: none !important;
    box-shadow: none !important;
  }

  &__content {
    @include tablet {
      display: flex;
      column-gap: 24px;
      width: 100%;
    }
  }

  &__wrapper {
    @include tablet {
      width: 100%;
      display: flex;
      column-gap: 24px;
    }
  }

  &__block-item {
    display: block;
    text-decoration: none;
    padding: 12px 16px;
    color: inherit;
    cursor: pointer;
  }

  &__qr-block {
    display: none;

    @include tablet {
      display: flex;
      align-items: center;
      column-gap: 2px;
      margin: 0;
    }

    img {
      width: 124px;
      height: 124px;
      padding: 15px;
    }
  }

  &__qr-block-text {
    color: color(mine-shaft);
    font-size: 14px;
    font-weight: 400;
    line-height: 20px;
  }

  &__apps-block {
    display: flex;
    align-items: center;
    border-radius: 8px;
    width: 100%;
    background-color: color(black-dark);
    justify-content: center;
  }

  &__apps-image {
    cursor: pointer;
  }
}

.#{$block}--theme--366 {
  :deep(.ui-accordion__header) {
    padding: 12px 16px;
    color: color(raiden-blue);

    @include tablet {
      border: none;
      padding: 0;
      margin-bottom: 8px;
      font-size: 15px !important;
    }
  }

  @include tablet {
    gap: 40px;
    padding: 48px 0;
    background-color: unset;
  }
  .#{$block} {
    &__block {
      @include tablet {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
    }

    &__block-item {
      @include fontCapture;
      line-height: normal;

      @include tablet {
        @include fontRegular15;
        line-height: 27px;
        text-align: unset;
        border: none;
        padding: 0;
        color: color(grey-dim);
      }

      @include small-desktop {
        @include fontRegular;
        line-height: 27px;
      }
    }

    &__content-right {
      @include tablet {
        display: flex;
        flex-direction: column;
      }
    }

    &__qr-block {
      @include tablet {
        display: flex;
        order: 2;
      }
    }

    &__apps {
      margin: 20px 0 12px 0;
      display: flex;
      flex-direction: column;
      row-gap: 12px;
      padding: 0 16px;

      @include tablet {
        order: 3;
      }

      @include small-desktop {
        display: grid;
        grid-template-columns: 133px 133px;
        gap: 10px;
        padding: 0;
        margin: 0;
      }
    }

    &__web-sites {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;

      @include tablet {
        order: 1;
        justify-content: start;
      }
    }

    &__web-sites-round {
      width: 40px;
      height: 40px;
      background: color(mine-shaft);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }

    &__web-sites-icon {
      color: color(white-light);
    }

    &__text {
      color: color(grey-dim);
      font-size: 12px;
      font-weight: 400;
      line-height: 20px;
      padding: 0 16px;
    }

    &__apps-image {
      max-width: 100%;

      @include tablet {
        height: 43px;
      }
    }
  }
}
.#{$block}--theme--gz {
  :deep(.ui-accordion__header) {
    padding: 10px 16px;
    font-size: 14px !important;
    font-weight: 700 !important;
    line-height: 24px !important;
    border-bottom: 1px solid color(grey-silver);

    @include tablet {
      border: none;
      padding: 0;
      margin-bottom: 8px;
      font-size: 16px !important;
    }
  }

  padding: 16px 0;

  @include tablet {
    padding: 48px 40px 32px 40px;
    background: color(white-light);
    box-shadow: 0px -0.5px 0px 0px rgba(0, 0, 0, 0.14);
    border-top: 1px solid color(grey-whisper);
    gap: 40px;
  }

  .#{$block} {
    &__block {
      @include tablet {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
    }
    &__apps {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;

      @include small-desktop {
        display: grid;
        grid-template-columns: repeat(2, 150px);
        gap: 10px;
      }
    }

    &__web-sites {
      @include tablet {
        display: flex;
        column-gap: 20px;
      }
      &-row {
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 10px 20px;
        gap: 8px;
        border-bottom: 1px solid color(grey-light-silver);
        text-decoration: none;

        @include tablet {
          border: none;
          padding: 0;
        }
      }

      &-icon {
        color: color(black-dark);
      }

      &-name {
        @include fontCapture;
        color: #797974;

        @include tablet {
          @include fontRegular;
        }
      }
    }

    &__web-sites-round {
      width: 32px;
      height: 32px;
      background: color(grey-concrete);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }

    &__text {
      color: color(grey-dim);
      font-size: 12px;
      font-weight: 400;
      line-height: 16px;
      margin-top: 24px;
      padding: 0 16px;

      @include tablet {
        @include fontCapture;
      }
    }

    &__block-item {
      @include fontRegular15();
      line-height: 27px;
      padding: 10px 16px;
      text-align: center;
      border-bottom: 1px solid color(grey-silver);

      @include small-desktop {
        @include fontRegular();
      }

      @include tablet {
        text-align: unset;
        border: none;
        padding: 0;
        color: color(grey-dim);
      }

      @include hover {
        color: color(secondary);
      }
    }

    &__apps-image {
      max-width: 160px;

      @include tablet {
        max-width: 150px;
      }
    }

    &__image-block {
      width: 100%;
      padding: 10px 0;
      display: flex;
      justify-content: center;
      border-bottom: 1px solid color(grey-silver);

      @include tablet {
        border: none;
        padding: 0;
        justify-content: start;
      }

      @include small-desktop {
        justify-content: center;
      }
    }

    &__header-title {
      @include fontBold15;
      line-height: 24px;
      margin-bottom: 15px;
      text-align: center;
      width: 100%;

      @include small-desktop {
        @include fontBoldRegular;
        line-height: 27px;
        text-align: unset;
      }

      @include tablet {
        text-align: unset;
      }
    }
  }
}
</style>
