<template>
  <div>
    <HeaderCheckoutWidget />
    <slot />
    <UiContainer>
      <FooterCheckoutWidget />
    </UiContainer>
    <BottomNavigation />
  </div>
</template>

<script setup lang="ts">
import { HeaderCheckoutWidget } from '~/features/header-checkout';
import { FooterCheckoutWidget } from '~/features/footer-checkout';
import { UiContainer } from '~/shared/ui/blocks/container';
import { BottomNavigation } from '~/features/bottom-navigation';
</script>

<style scoped lang="scss"></style>
