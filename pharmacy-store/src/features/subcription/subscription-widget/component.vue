<template>
  <div :class="b()">
    <div v-if="isBig" :class="b('home-subscription')">
      <UiContainer :with-paddings="true">
        <div :class="b('action')">
          <p :class="b('action-text')">
            Подпишитесь и получайте первыми лучшие предложения!
          </p>
          <div :class="b('description')">
            <p>
              Пришлем только лучшие предложения, подобранные специально для вас.
            </p>
            <p>Акции, новинки и спецпредложения.</p>
          </div>
          <div :class="b('pages')">
            <SubscriptionForm />
            <div :class="b('socials')">
              <p :class="b('social-text')">Наши страницы в социальных сетях</p>
              <div :class="b('social-icons')">
                <a href="https://www.youtube.com/@apteka36.6">
                  <img :src="YoutubeIcon" alt="" loading="lazy" />
                </a>
                <a href="https://vk.com/apteka36i6">
                  <img :src="VkIcon" alt="" loading="lazy" />
                </a>
              </div>
            </div>
          </div>

          <img
            :src="LetterImage"
            alt=""
            :class="b('letter-image')"
            loading="lazy"
          />
        </div>
      </UiContainer>
    </div>
    <div v-else :class="b('pages-subscription')">
      <UiContainer :with-paddings="false">
        <div :class="b('subscription')">
          <div :class="b('pages-action')">
            <h2 :class="b('pages-title')">
              Подпишитесь на новости, акции и полезные советы!
            </h2>
            <SubscriptionForm />
          </div>
          <div :class="b('pages-social')">
            <p :class="b('pages-description')">
              Наши страницы в социальных сетях
            </p>
            <img :class="b('pages-icon')" :src="VkIcon" alt="" loading="lazy" />
          </div>
        </div>
      </UiContainer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'nuxt/app';
import { computed } from 'vue';
import { routerName } from '@/router';
import { UiContainer } from '@/shared/ui/blocks/container';
import LetterImage from '@/public/home/366/subscription/letter.png';
import YoutubeIcon from '@/public/home/366/subscription/youtube.png';
import VkIcon from '@/public/home/366/subscription/vk.png';
import { SubscriptionForm } from '@/features/subcription/subscription-form';
import { useStyle } from '@/shared/lib/style';

const route = useRoute();

const isBig = computed(() => {
  return route.name === routerName.INDEX;
});

const { b } = useStyle('subscription');
</script>

<style scoped lang="scss">
$block: 'subscription';

.#{$block} {
  &__home-subscription {
    margin-top: 20px;
    padding: 20px 16px;
    background: color(shamrock);
    gap: 12px;

    @include tablet {
      margin-top: 20px;
      padding: 20px 0;
    }

    @include small-desktop {
      margin-top: 41px;
      padding: 40px 0;
      gap: 20px;
    }
  }

  &__action {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 12px;

    @include small-desktop {
      gap: 20px;
    }
  }

  &__action-text {
    @include fontMedH3Little;
    line-height: 30px;
    color: color(white-light);

    @include tablet {
      @include fontMedH2;
      line-height: 30px;
    }

    @include small-desktop {
      @include fontMedH1;
      line-height: 32px;
    }
  }

  &__description {
    display: none;
    color: color(white-light);
    font-size: 16px;
    font-weight: 400;
    line-height: 24px;

    @include tablet {
      display: block;
    }
  }

  &__socials {
    display: flex;
    flex-direction: column;
    @include small-desktop {
      flex-direction: row;
      align-items: center;
      gap: 20px;
      z-index: 2;
    }
  }

  &__social-text {
    color: color(white-light);
    font-size: 14px;
    font-weight: 400;
    line-height: 20px;
  }

  &__social-icons {
    margin-top: 4px;
    display: flex;
    gap: 8px;

    @include tablet {
      justify-content: flex-end;
    }
  }

  &__pages {
    display: flex;
    flex-direction: column;
    gap: 12px;

    @include tablet {
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
    }
  }

  &__letter-image {
    display: none;
    @include desktop {
      display: block;
      position: absolute;
      right: 0;
      top: -40px;
      z-index: 1;
    }
  }

  &__pages-subscription {
    padding: 20px 40px;
    background: color(shamrock);

    @include tablet {
      padding: 40px;
    }
  }

  &__subscription {
    display: flex;
    flex-direction: column;
    gap: 12px;

    @include tablet {
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
    }
  }

  &__pages-social {
    display: flex;
    flex-direction: column;
    row-gap: 8px;

    @include tablet {
      align-items: flex-end;
    }

    @include small-desktop {
      flex-direction: row;
      align-items: center;
      column-gap: 12px;
      row-gap: 0;
    }
  }

  &__pages-action {
    display: flex;
    flex-direction: column;
    row-gap: 8px;

    @include desktop {
      flex-direction: row;
      row-gap: 0;
    }
  }

  &__pages-title {
    color: color(white-light);
    font-weight: 700;
    font-size: 18px;
    line-height: 24px;

    @include desktop {
      max-width: 250px;
    }
  }

  &__pages-description {
    @include fontRegular15;
    line-height: 22px;

    display: flex;
    align-items: center;
    column-gap: 12px;
    color: color(white-light);
  }

  &__pages-icon {
    width: 34px;
    height: 34px;
    cursor: pointer;

    @include tablet {
      width: 48px;
      height: 48px;
    }
  }
}
</style>
