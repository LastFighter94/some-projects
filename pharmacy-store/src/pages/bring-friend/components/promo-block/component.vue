<template>
  <div v-if="referral" :class="b(true)">
    <div :class="b('title-block')">
      <UiIcon
        :name="IconName.PRESENT"
        width="52"
        height="52"
        :class="b('icon-present')"
        is-filled
        type="solid"
      />

      <div :class="b('text')">
        <h4 :class="b('title')">{{ $t('bringFriend.promoForFriend') }}</h4>
        <div :class="b('promo-string')">
          <p :class="b('promo-code')">{{ referral.code }}</p>
          <UiIcon
            :name="IconName.COPY"
            width="24"
            height="24"
            :class="b('icon-copy')"
            @click="copyText(referral?.code || '')"
          />
        </div>
      </div>
    </div>

    <FormButton
      :class="b('button')"
      :style-type="ButtonStyle.FILLED"
      @click="copyText(fullReferralUrl)"
    >
      {{ $t('bringFriend.share') }}
    </FormButton>
  </div>
</template>
<script setup lang="ts">
import { PropType } from 'vue';
import { RouteLocationRaw, useRouter } from 'vue-router';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { useStyle } from '@/shared/lib/style';
import { IReferralFromServer } from '@/entities/referral/model/server-model';
import { ButtonStyle, FormButton } from '@/shared/ui/form/button';
import { routerPath } from '@/router';

const props = defineProps({
  referral: {
    type: Object as PropType<IReferralFromServer | null>,
    default: () => null,
  },
});

const router = useRouter();

const fullReferralUrl = computed(() => {
  if (!props.referral?.code) return '';
  const routeLocation = routerPath.referral(props.referral.code);
  const relativePath = router.resolve(routeLocation).href;
  return window.location.origin + relativePath;
});

function copyText(text: string) {
  navigator.clipboard.writeText(text);
}

const { b } = useStyle('promo-block');
</script>

<style scoped lang="scss">
$block: promo-block;

.#{$block} {
  position: relative;
  width: 100%;
  height: 140px;
  background: color(sky-blue);
  border-radius: 12px;
  padding: 16px;
  color: color(mine-shaft);

  @include small-desktop {
    width: 400px;
  }

  &__title-block {
    display: flex;
    gap: 12px;
    align-items: center;
  }

  &__button {
    position: absolute;
    width: calc(100% - 32px);
    bottom: 16px;
    left: 50%;
    transform: translateX(-50%);
  }

  &__promo-string {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__icon-copy {
    color: color(mine-shaft);

    @include hover {
      cursor: pointer;
      color: color(secondary);
    }
  }

  &__title {
    @include fontBoldH4;
    line-height: 28px;
  }

  &__promo-code {
    @include fontBoldRegular;
    line-height: 24px;
  }

  &__icon-present {
    color: color(pink-800);
  }
}
</style>
