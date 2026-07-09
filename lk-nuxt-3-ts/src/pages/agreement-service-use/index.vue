<template>
  <UiSpinLoader v-if="isLoading" />

  <div v-else :class="b()">
    <PageHeaderSection
      :name="title"
      :margin-bottom-desktop-size="'0'"
      :margin-bottom-mobile-size="'0'"
    />

    <div v-html="body" />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { PageHeaderSection } from '~/features/page-header-section';
import { UiSpinLoader } from '~/shared/ui/spin-loader';
import { useGetDoc } from '~/composables/useGetDoc';

const { b } = useStyle('agreement-service-use');

const { body, title, isLoading } = useGetDoc('cookies');
</script>

<style scoped lang="scss">
$block: 'agreement-service-use';

.#{$block} {
}
</style>
