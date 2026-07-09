<template>
  <div :class="b('content')">
    <p :class="b('title')">{{ title }}:</p>

    <div :class="b('texture-container')">
      <div
        :class="b('texture-content', { 'display-grid': options.length > 4 })"
      >
        <div
          v-for="item in options"
          :key="item.id"
          :class="b('texture-items', { selected: item.id === selected?.id })"
          @click="selectOption(item)"
        >
          {{ item.text }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { PersonalizedSecurityCardOption } from '@/pages/posovetudermatologa/components/personalized-security';

const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  options: {
    type: Array as PropType<PersonalizedSecurityCardOption[]>,
    default: () => [],
  },
  selected: {
    type: Object as PropType<PersonalizedSecurityCardOption | null>,
    default: null,
  },
});

onMounted(() => {
  if (props.options.length) selectOption(props.options[0]);
});

function selectOption(option: PersonalizedSecurityCardOption) {
  console.log('kokoko');
  console.log(option);
  emit('select', option);
}

const emit = defineEmits(['select']);
const { b } = useStyle('personalized-security-card');
</script>

<style scoped lang="scss">
$block: 'personalized-security-card';

.#{$block} {
  &__content {
    background-color: color(frosted-pearl);
    border: 1px solid color(silver-haze);
    border-radius: 40px;
    display: flex;
    flex-direction: column;
    margin-top: 17px;
    padding: 30px 28px 35px 26px;
    width: 100%;

    @include tablet {
      align-items: start;
      padding: 30px 50px 20px 50px;
      width: max-content;
    }
  }

  &__title {
    width: 100%;
    font-size: 30px;
    font-weight: 400;
    white-space: nowrap;
    text-align: center;
    color: color(black-dark);
  }

  &__texture-container {
    display: flex;

    @include tablet {
      justify-content: center;
      gap: 35px;
    }
  }

  &__texture-content {
    display: flex;
    flex-direction: column;
    row-gap: 27px;
    column-gap: 10px;
    margin-top: 23px;

    @include tablet {
      column-gap: 0;
    }

    &--display-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      grid-template-rows: repeat(4, 1fr);
    }
  }

  &__texture-items {
    display: flex;
    align-items: center;
    font-size: 25px;
    font-weight: 400;
    line-height: 35px;
    color: color(black-dark);
    cursor: pointer;

    &:before {
      content: '';
      width: 40px;
      height: 40px;
      display: inline-block;
      background-image: url('@/assets/icons/solid/personalized-security-sun.svg');
      background-size: cover;
      margin-right: 16px;
    }

    &--selected {
      &:before {
        background-image: url('@/assets/icons/solid/personalized-security-fullfilled-sun.svg');
        background-size: cover;
      }
    }
  }
}
</style>
