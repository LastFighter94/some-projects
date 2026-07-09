<template>
  <UserLayout
    :page-title="
      $t(
        isDefaultTheme
          ? 'bonusProgram.clubCard366'
          : 'bonusProgram.bonusProgram',
      )
    "
    center-block-max-width="none"
    :is-bordered-gz="false"
  >
    <template #default>
      <LoyaltyCard :info="info" :history="history" />
    </template>
  </UserLayout>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { ref } from 'vue';
import { UserLayout } from '@/features/user/layout';
import { LoyaltyCard } from '@/pages/loyalty-card/components/content';
import { ILoyaltyCard, ILoyaltyCardHistory } from '@/entities/user/model';
import { userApi } from '@/entities/user';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();
const info = ref<ILoyaltyCard | null>(null);
const history = ref<ILoyaltyCardHistory | null>(null);

onMounted(async () => {
  info.value = await userApi.getUserLoyaltyCard();
  history.value = await userApi.getUserLoyaltyCardHistory();
});
</script>
