<template>
  <div :class="b('no-subscription-wrapper')">
    <BigNotesUiLogic
      title="Пока что нет подписки!"
      description="У вас еще нет подписки, посмотрите каталог и выберите то, что вам больше подходит"
    >
      <template #media>
        <img
          :src="noSubscriptions"
          alt="noSubscriptions"
          :class="b('no-subscription-img')"
        />
      </template>

      <template #action>
        <UiButton
          :color="BtnColors.Primary"
          name="Перейти в каталог"
          @click="goToCatalog"
        />
      </template>
    </BigNotesUiLogic>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { BtnColors } from '~/shared/ui/button/model.ts';
import { UiButton } from '~/shared/ui/button';
import noSubscriptions from '~/assets/images/no_subscriptions.png';
import { BigNotesUiLogic } from '~/features/big-notes-ui-logic';
import { routerName } from '~/router/model.ts';

const router = useRouter();

const goToCatalog = async () => {
  await router.push({
    name: routerName.CATALOG,
  });
};

const { b } = useStyle('no-subscription-rent-page-info');
</script>

<style scoped lang="scss">
$block: 'no-subscription-rent-page-info';

.#{$block} {
  &__no-subscription-wrapper {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
  }

  &__no-subscription-img {
    width: 240px;

    @include tablet {
      width: 380px;
    }
  }

  &__no-subscription-img {
    border-radius: 24px;
  }
}
</style>
