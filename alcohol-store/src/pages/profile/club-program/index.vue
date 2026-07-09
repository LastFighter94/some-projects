<template>
  <div :class="b()">
    <NuxtLink :to="routerName.CLUB_PROGRAM" :class="b('head')">
      <SvgIcon
        :class="b('arrow-icon')"
        name="arrowLeft"
        width="24"
        height="24"
      />
      Клубная программа
    </NuxtLink>

    <div :class="b('wrapper')">
      <div :class="b('wrapper-top')">
        <PersonalDiscountCard />
        <RequiredAmountCard />
      </div>
      <ClubProgramProgressBar />
    </div>
  </div>
</template>

<script setup lang="ts">
import { routerName } from '~/router/model.ts';
import { SvgIcon } from '~/shared/ui/svg';
import { PersonalDiscountCard } from '~/pages/profile/club-program/components/personal-discount-card';
import { RequiredAmountCard } from '~/pages/profile/club-program/components/required-amount-card';
import { ClubProgramProgressBar } from '~/pages/profile/club-program/components/club-program-progress-bar';
import { useStyle } from '~/shared/lib/style';

// API прикреплено, но бэкенд ещё не готов/
// import { userApi } from '~/entities/user';
// import type { ILoyaltyCard, ILoyaltyCardHistory } from '~/entities/user/model';

// const info = ref<ILoyaltyCard | null>(null);
// const history = ref<ILoyaltyCardHistory | null>(null);

// onMounted(async () => {
//   info.value = await userApi.getUserLoyaltyCard();
//   history.value = await userApi.getUserLoyaltyCardHistory();
// });

const { b } = useStyle('club-program');
</script>

<style scoped lang="scss">
$block: 'club-program';

.#{$block} {
  width: 100%;

  &__arrow-icon {
    @include small-desktop {
      display: none;
    }
  }

  &__head {
    display: flex;
    align-items: center;
    gap: 6px;
    color: color(dark-violet);
    font-size: 28px;
    font-weight: 700;
    line-height: 120%;
    text-decoration: none;

    @include small-desktop {
      font-size: 40px;
      line-height: 130%;
    }
  }

  &__wrapper {
    margin-top: 24px;
    display: flex;
    flex-direction: column;
    gap: 16px;

    @include small-desktop {
      margin-top: 32px;
      gap: 20px;
    }

    &-top {
      display: flex;
      flex-direction: column;
      gap: 12px;
      @include small-desktop {
        flex-direction: unset;
        gap: 20px;
      }
    }
  }
}
</style>
