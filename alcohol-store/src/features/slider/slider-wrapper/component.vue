<template>
  <div :class="b()">
    <MainTopSection
      :name="name"
      :button-text="buttonText"
      :with-margin="withMargin"
    />
    <!--    <MainTopSection :name="name" :button-text="buttonText" without-margin />-->

    <OptionsHeader
      v-if="options"
      :options="props.options"
      :active-option="activeOption"
      @update:active-option="updateActiveOption"
    />

    <slot />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { MainTopSection } from '~/pages/home/components/main-top-section';
import { OptionsHeader } from '~/features/options';

const props = defineProps<{
  name: string;
  buttonText?: string;
  options?: string[];
  withMargin?: boolean;
}>();

const activeOption = ref<string>(props.options?.[0] ?? '');

function updateActiveOption(newOption: string) {
  activeOption.value = newOption;
}

const { b } = useStyle('slider-wrapper-block');
</script>

<style lang="scss">
$block: 'slider-wrapper-block';

.#{$block} {
  display: flex;
  flex-direction: column;
}
</style>
