<template>
  <UiBreadcrumbs :list="breadcrumbs" />
  <div :class="b(true)">
    <HealthyClubSection
      :is-authed="isAuthorized"
      @open-sign-in-modal="isSignInModalOpened = true"
    />

    <BenefitsSection />

    <CardsSection />

    <MemberSection />

    <FormButton
      v-if="!isAuthorized"
      :style-type="ButtonStyle.FILLED"
      :class="b('toxic-button')"
      @click="isSignInModalOpened = true"
    >
      Присоединиться!
    </FormButton>

    <QuestionSection />

    <SignInModal
      v-if="isSignInModalOpened"
      v-model:show="isSignInModalOpened"
    />
  </div>
</template>

<script setup lang="ts">
import { defineAsyncComponent, ref, computed } from 'vue';
import { useRequestURL } from 'nuxt/app';
import { UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { routerPath } from '@/router';
import { useCityStore } from '@/entities/city';
import { useStyle } from '@/shared/lib/style';
import { HealthyClubSection } from '@/pages/pravila-programmy/components/healthy-club-section';
import { BenefitsSection } from '@/pages/pravila-programmy/components/benefits-section';
import { CardsSection } from '@/pages/pravila-programmy/components/cards-section';
import { MemberSection } from '@/pages/pravila-programmy/components/member-section';
import { QuestionSection } from '@/pages/pravila-programmy/components/questions-section';
import { ButtonStyle, FormButton } from '@/shared/ui/form/button';
import { useUserStore } from '@/entities/user';
import { seoConfig } from '@/shared/config';

const cityStore = useCityStore();
const userStore = useUserStore();
const isSignInModalOpened = ref(false);
const pageUrl = useRequestURL();
const breadcrumbs = [
  { name: cityStore.mainPageName, link: routerPath.index() },
  { name: 'Программа лояльности 36,6. Выгода до 50% с бонусной картой' },
];

const isAuthorized = computed(() => {
  return userStore.isAuthorized;
});

const SignInModal = defineAsyncComponent(
  () => import('@/features/user/authorization-modal/component.vue'),
);

useSeoMeta(seoConfig.pravilaProgrammyPage(pageUrl));
const { b } = useStyle('program-rules');
</script>

<style scoped lang="scss">
$block: program-rules;

.#{$block} {
  position: relative;
  width: 100%;
  background: color(dark-blue);

  &__toxic-button {
    @include fontBoldH4;
    line-height: 24px;
    display: block;
    background: color(grass-green) !important;
    width: 280px;
    height: 64px;
    margin: 40px auto 20px auto;
    border-radius: 12px;
  }
}
</style>
