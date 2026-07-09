<template>
  <div :class="b()">
    <MainTopSection :name="'Преимущества'" />

    <div :class="b('benefits')">
      <div
        v-for="(benefit, index) in props.benefits"
        :key="index"
        :class="b('benefit')"
      >
        <SvgIcon
          :name="benefit.icon"
          :width="widthAndHeight"
          :height="widthAndHeight"
        />
        <p>{{ benefit.text }}</p>
        <NuxtLink :class="b('link')" :to="{ name: benefit.link }">
          {{ benefit.linkText }}

          <SvgIcon name="arrowRight" />
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';
import { SvgIcons } from '~/shared/ui/svg/model.ts';
import { MainTopSection } from '~/pages/home/components/main-top-section';

const { isDesktop } = useDevice();

const widthAndHeight = isDesktop ? '50px' : '16px';
const { b } = useStyle('benefits-block-desktop');

const props = defineProps<{
  benefits: {
    icon: keyof typeof SvgIcons;
    text: string;
    linkText: string;
    link: string;
  }[];
}>();
</script>

<style scoped lang="scss">
$block: 'benefits-block-desktop';

/* Блок banner-slider */
.#{$block} {
  display: flex;
  gap: 12px;
  flex-direction: column;

  &__benefits {
    display: flex;
    gap: 12px;
  }

  &__benefit {
    display: flex;
    flex-direction: column;
    padding: 24px;
    border-radius: 16px;
    background: color('light-grey');
    color: color('text-pr');
    width: 100%;

    font-family: Manrope, serif;
    font-size: 16px;
    font-weight: 600;
    line-height: 140%;
    gap: 16px;

    p {
      margin: 0;
    }
  }

  &__link {
    text-decoration: none;
    margin-top: auto; /* Прижимает span к низу карточки */
    color: color('amethyst-purple');
    display: flex;
    align-items: center;
    gap: 4px;
    cursor: pointer; /* если нужно дать интерактив */
  }
}
</style>
