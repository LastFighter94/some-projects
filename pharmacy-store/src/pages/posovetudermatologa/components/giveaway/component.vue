<template>
  <UiContainer>
    <div :class="b(true)">
      <p :class="b('title')">
        <span :class="b('title-diff')">КАК ПРИНЯТЬ</span>УЧАСТИЕ В РОЗЫГРЫШЕ
      </p>
      <div :class="b('image-container')">
        <img
          v-for="(image, index) in giveawayImages"
          :key="index"
          :class="b('image')"
          :src="image"
          alt="image"
          @click="toggleGiveawayImage"
        />
      </div>
      <p :class="b('subtitle')">
        ДРУГИЕ УСЛОВИЯ
        <span :class="b('subtitle-diff')"> РОЗЫГРЫША</span>
      </p>
      <a
        href="/posovetudermatologa/posovetudermatologa.pdf"
        target="_blank"
        rel="noopener noreferrer"
      >
        <picture>
          <source
            :srcset="isDefaultTheme ? GiveawayDesktop366 : GiveawayDesktopGz"
            :media="`(min-width: ${Media.desktop}px)`"
            :class="b('image')"
          />
          <img
            :class="b('full-image')"
            :src="isDefaultTheme ? GiveawayMobile366 : GiveawayMobileGz"
            alt=""
          />
        </picture>
      </a>
      <UserSignIn :show="isOpenModal" @update:show="closeSignInModal" />
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import GiveawayGz from '@/public/placeholder/gz/posovetudermatologa/giveawayGz.png';
import Giveaway366 from '@/public/placeholder/gz/posovetudermatologa/giveaway366.png';
import Giveaway1 from '@/public/placeholder/gz/posovetudermatologa/giveaway1.png';
import Giveaway2 from '@/public/placeholder/gz/posovetudermatologa/giveaway2.png';
import GiveawayMobileGz from '@/public/placeholder/gz/posovetudermatologa/giveaway-mobile-gz.png';
import GiveawayMobile366 from '@/public/placeholder/gz/posovetudermatologa/giveaway-mobile-366.png';
import GiveawayDesktopGz from '@/public/placeholder/gz/posovetudermatologa/giveaway-desktop-gz.png';
import GiveawayDesktop366 from '@/public/placeholder/gz/posovetudermatologa/giveaway-desktop-366.png';
import { useStyle } from '@/shared/lib/style';
import { Media } from '@/shared/lib/media.ts';
import { useUserStore } from '@/entities/user';
import { UserSignIn } from '@/features/user/authorization-modal';
import { UiContainer } from '@/shared/ui/blocks/container';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const userStore = useUserStore();
const isOpenModal = ref(false);

const giveawayImages = isDefaultTheme
  ? [Giveaway366, Giveaway1, Giveaway2]
  : [GiveawayGz, Giveaway1, Giveaway2];

const authorized = computed(() => {
  return userStore.isAuthorized;
});

function toggleGiveawayImage() {
  if (!authorized.value) {
    isOpenModal.value = true;
  }
}

function closeSignInModal() {
  isOpenModal.value = false;
}

const { b } = useStyle('giveaway');
</script>

<style scoped lang="scss">
$block: 'giveaway';

.#{$block} {
  background-color: color(cloud-veil);
  border-radius: 40px;
  padding-top: 46px;

  @include tablet {
    border-radius: 58px;
    margin: 0 auto;
    padding: 90px 0 13px 0;
  }

  &__title-diff,
  &__subtitle-diff {
    display: block;
    text-align: center;
    font-family: 'DearJoe', sans-serif;
    font-style: italic;
    letter-spacing: 2px;
    font-size: 30px;
    line-height: 34px;

    @include tablet {
      line-height: unset;
      font-size: 54px;
      padding-bottom: 20px;
      white-space: unset;
    }
  }

  &__title-diff {
    @include tablet {
      font-size: 120px;
      letter-spacing: 13px;
      padding-bottom: 30px;
    }
  }

  &__subtitle {
    @include tablet {
      padding-top: 100px;
    }
  }

  &__subtitle-diff {
    @include tablet {
      font-size: 120px;
      letter-spacing: 13px;
      padding-top: 54px;
    }
  }

  &__title,
  &__subtitle {
    text-align: center;
    font-size: 33px;
    line-height: 34px;
    letter-spacing: -1px;

    @include tablet {
      padding-bottom: 85px;
      font-size: 54px;
    }
  }

  &__image-container {
    @include over-desktop {
      display: flex;
    }
  }

  &__image {
    width: 100%;
    cursor: pointer;

    @include tablet {
      width: 33.33%;
    }
  }

  &__full-image {
    width: 100%;
    cursor: pointer;
  }

  &__image:nth-child(2) {
    @include tablet {
      transform: translateY(-40px);
    }
  }
}
</style>
