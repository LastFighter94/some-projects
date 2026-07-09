<template>
  <UiContainer>
    <div :class="b()">
      <NuxtLink
        v-for="item in bottomNavigationData"
        :key="item.id"
        :class="b('block')"
        :to="item.link"
        @click="activeIndex = item.id"
      >
        <component
          :is="item.icon"
          :class="[b('icon'), { active: activeIndex === item.id }]"
        />
        <p :class="[b('text'), { active: activeIndex === item.id }]">
          {{ item.text }}
        </p>
      </NuxtLink>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { UiContainer } from '~/shared/ui/blocks/container';
import { bottomNavigationData } from '~/features/bottom-navigation/model';
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('bottom-navigation');

const activeIndex = ref(0);
</script>

<style scoped lang="scss">
$block: 'bottom-navigation';

.#{$block} {
  width: 100%;
  padding: 6px 13px;
  position: fixed;
  z-index: 1001;
  background-color: color(white);
  bottom: 0;
  left: 0;
  display: flex;
  justify-content: space-between;
  gap: 17px;

  @include tablet {
    display: none;
  }

  .#{$block}__block {
    text-decoration: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    transition: color 0.2s;

    @include hover {
      .#{$block}__text,
      .#{$block}__icon {
        color: color(dark-violet);
      }
    }
  }

  &__icon {
    width: 24px;
    height: 24px;
    color: color(dark-grey);
    transition: color 0.2s;
  }

  &__text {
    color: color(dark-grey);
    font-size: 12px;
    font-weight: 600;
    line-height: 130%;
    transition: color 0.2s;
  }

  &__icon.active,
  &__text.active {
    color: color(dark-violet);
  }
}
</style>
