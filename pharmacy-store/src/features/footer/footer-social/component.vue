<template>
  <div :class="b(true)">
    <div :class="b('web-sites')">
      <NuxtLink
        v-for="(item, i) in socialLinks"
        :key="i"
        :to="item.link"
        :class="b('web-sites-block')"
      >
        <div :class="b('web-sites-round')">
          <UiIcon
            :class="b('web-sites-icon')"
            :width="getIconSize"
            :height="getIconSize"
            :name="item.icon"
          />
        </div>
        <div v-if="!isDefaultTheme">{{ item.name }}</div>
      </NuxtLink>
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
        @click="onSocialLinkClicked"
      >
        <img :class="b('apps-image')" :src="item.image" loading="lazy" alt="" />
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';
import AppStore366 from '@/public/footer/global/app-store.png';
import RuStore366 from '@/public/footer/global/ru-store.png';
import GooglePlay366 from '@/public/footer/global/google-play.png';
import Huawei366 from '@/public/footer/global/huawei.png';
import Qr366 from '@/public/footer/366/366-app-qr-footer.jpg';
import QrGZ from '@/public/footer/gz/gz-app-qr-footer.jpg';
import { useMindbox } from '@/shared/services/mindbox.ts';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();
const mindbox = useMindbox();

const socialApplications = [
  {
    link: isDefaultTheme
      ? 'https://redirect.appmetrica.yandex.com/serve/892127206401171834?utm_source=desctop&utm_medium=site&utm_campaign=footer_store_button'
      : 'https://redirect.appmetrica.yandex.com/serve/315665387553295812?utm_source=desctop&utm_medium=site&utm_campaign=footer_store_button',
    image: AppStore366,
  },
  {
    link: isDefaultTheme
      ? 'https://redirect.appmetrica.yandex.com/serve/172848961416077502?utm_source=desctop&utm_medium=site&utm_campaign=footer_store_button'
      : 'https://redirect.appmetrica.yandex.com/serve/459780604150435221?utm_source=desctop&utm_medium=site&utm_campaign=footer_store_button',
    image: GooglePlay366,
  },
  {
    link: isDefaultTheme
      ? 'https://redirect.appmetrica.yandex.com/serve/316187179556617025?utm_source=desctop&utm_medium=site&utm_campaign=footer_store_button'
      : 'https://redirect.appmetrica.yandex.com/serve/892126164368260257?utm_source=desctop&utm_medium=site&utm_campaign=footer_store_button',
    image: Huawei366,
  },
  {
    link: isDefaultTheme
      ? 'https://redirect.appmetrica.yandex.com/serve/316946639161938920?utm_source=desctop&utm_medium=site&utm_campaign=footer_store_button'
      : 'https://redirect.appmetrica.yandex.com/serve/533119424849323650?utm_source=desctop&utm_medium=site&utm_campaign=footer_store_button',
    image: RuStore366,
  },
];

const socialLinks = [
  {
    name: 'Телеграм',
    icon: IconName.TELEGRAM,
    link: isDefaultTheme
      ? 'https://t.me/Apteki366_bot'
      : 'https://t.me/AptekiGorzdrav_bot',
  },
  {
    name: 'ВКонтакте',
    icon: IconName.VK,
    link: isDefaultTheme
      ? 'https://vk.com/apteka36i6'
      : 'https://vk.com/gorzdrav',
  },
];

const { b } = useStyle('footer-social');

const qrCode = computed(() => {
  return isDefaultTheme ? Qr366 : QrGZ;
});

const getIconSize = computed(() => {
  return isDefaultTheme ? '24' : '40';
});

function onSocialLinkClicked() {
  mindbox.movedToAppstoreGooglePlay();
}
</script>

<style scoped lang="scss">
$block: 'footer-social';

.#{$block} {
  width: 100%;

  &__qr-block {
    display: flex;
    flex-direction: column;
    margin-bottom: 10px;

    @include tablet {
      align-items: center;
      flex-direction: row;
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
}
.#{$block}--theme--366 {
  .#{$block} {
    &__call {
      color: color(grey-dim);
      font-size: 16px;
      font-weight: 400;
      line-height: 24px;
      display: flex;
      align-items: center;
      text-decoration: none;
      margin-bottom: 15px;
    }

    &__web-sites {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 10px;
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

    &__apps {
      display: flex;
      flex-direction: column;
      row-gap: 10px;

      @include small-desktop {
        display: grid;
        grid-template-columns: 106px 106px;
        column-gap: 38px;
      }
    }

    &__apps-image {
      width: 133px;
      height: 43px;
    }
  }
}
.#{$block}--theme--gz {
  .#{$block} {
    &__web-sites {
      display: flex;
      align-items: center;
      flex-direction: row-reverse;
      justify-content: flex-end;
      gap: 20px;
      margin-bottom: 16px;
    }

    &__web-sites-block {
      display: flex;
      align-items: center;
      gap: 12px;
      text-decoration: none;
      color: color(grey-dim);

      @include hover {
        color: color(secondary);
      }
    }

    &__web-sites-icon {
      color: color(black-dark);
    }

    &__web-sites-round {
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }

    &__apps {
      display: flex;
      flex-direction: column;
      row-gap: 8px;

      @include small-desktop {
        display: grid;
        grid-template-columns: 106px 106px;
        column-gap: 38px;
        row-gap: 10px;
      }
    }

    &__apps-image {
      width: 133px;
      height: 43px;
    }
  }
}
</style>
