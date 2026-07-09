<template>
  <div>
    <HeaderWidget />
    <UiContainer>
      <UiBreadcrumbs />
    </UiContainer>
    <slot />
    <UiContainer>
      <FooterWidget />
    </UiContainer>
    <BottomNavigation />
    <AuthFeature />
  </div>
</template>

<script setup lang="ts">
import { HeaderWidget } from '~/features/header';
import { UiBreadcrumbs } from '~/shared/ui/breadcrumbs';
import { FooterWidget } from '~/features/footer';
import { UiContainer } from '~/shared/ui/blocks/container';
import { BottomNavigation } from '~/features/bottom-navigation';
import { AuthFeature } from '~/features/auth';
</script>

<style scoped lang="scss"></style>
