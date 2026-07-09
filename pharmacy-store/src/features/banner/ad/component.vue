<template>
  <div v-if="banner && (banner.adId || banner.owner)" :class="b(true)">
    <ModalDropdown
      placement="bottom-end"
      :is-show-arrow="true"
      width="230px"
      z-index="29"
    >
      <div :class="b('block')">
        <UiIcon
          :name="IconName.EXCLAMATION"
          width="16"
          height="16"
          :class="b('icon')"
        />
        <p :class="b('text')">{{ $t('bannerAd.shortTitle') }}</p>
      </div>

      <template #popper>
        <div :class="b('popup')">
          <p :class="b('popup-title')">{{ $t('bannerAd.detailedTitle') }}</p>
          <p v-if="banner.owner" :class="b('popup-text')">{{ banner.owner }}</p>
          <div
            v-if="banner.adId"
            :class="b('popup-link', true)"
            @click="copyAdLink"
          >
            <UiIcon :name="IconName.CLIPBOARD" width="14" height="17" />
            <span>{{ text }}</span>
          </div>
        </div>
      </template>
    </ModalDropdown>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { ModalDropdown } from '@/shared/ui/modal/dropdown';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { useStyle } from '@/shared/lib/style';
import { BannerSection } from '@/entities/banner';
import { PromotionItemData, PromotionPage } from '@/entities/promotion';

const props = defineProps({
  picture: {
    type: Object as PropType<
      BannerSection | PromotionItemData | PromotionPage | null
    >,
    default: () => null,
  },
});

const { t } = useI18n();
const text = ref(t('bannerAd.copy.default'));
const banner = computed(() => props.picture);

async function copyAdLink() {
  try {
    await navigator.clipboard.writeText(banner.value?.adId || '');
    text.value = t('bannerAd.copy.success');
  } catch (error) {
    text.value = t('bannerAd.copy.error');
  }
}

const { b } = useStyle('home-ad');
</script>

<style scoped lang="scss">
$block: 'home-ad';

.#{$block} {
  position: absolute;
  right: 0;

  &__block {
    display: flex;
    align-items: center;
    gap: 2px;
    padding: 2px 4px;
    border-radius: 2px;
    background: rgba(255, 255, 255, 0.8);
    cursor: pointer;
  }

  &__text {
    font-size: 12px;
    font-weight: 400;
    line-height: 16px;
  }

  &__popup {
    padding: 14px 16px;
    @include fontCapture;
    color: color(grey-dim);
  }

  &__popup-title {
    @include fontBoldCapture;
    color: color(mine-shaft);
    margin-bottom: 12px;
  }

  &__popup-text {
    margin-bottom: 5px;
  }

  &__popup-link {
    display: flex;
    align-items: center;
    gap: 7px;
    cursor: pointer;

    &:hover {
      color: color(secondary);
    }
  }
}

.#{$block}--theme--gz {
  top: 8px;
  right: 8px;

  .#{$block}__block {
    &:hover {
      color: color(primary);
    }
  }
}

.#{$block}__popup-link--theme--gz {
  &:hover {
    color: color(primary);
  }
}
</style>
