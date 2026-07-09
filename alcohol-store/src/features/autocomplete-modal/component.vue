<template>
  <div :class="b()">
    <h1 :class="b('title')">{{ title }}</h1>
    <UiInput
      v-model="currentList"
      input-type="text"
      placeholder="Введите название"
      label="Список избранного"
    />

    <p :class="b('name-offers')">Предлагаемые названия</p>
    <div :class="b('offers')">
      <p
        v-for="offer in offers"
        :key="offer.id"
        :class="b('offers-text')"
        @click="setCurrentList(offer.label)"
      >
        {{ offer.label }}
      </p>
    </div>

    <UiButton
      name="Сохранить"
      :class="b('save-button')"
      :size="BtnSizes.VerySlim"
      @click="onSave"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import { UiInput } from '~/shared/ui/ui-input/input';
import { useStyle } from '~/shared/lib/style';

interface IOffersData {
  id: number;
  label: string;
}

const props = defineProps<{
  title?: string;
  offers: IOffersData[];
  initialValue?: string;
}>();

const emits = defineEmits<{
  (event: 'save', name: string): void;
}>();

const currentList = ref('');

watchEffect(() => {
  currentList.value = props.initialValue ?? '';
});

const setCurrentList = (name: string) => {
  currentList.value = name;
};

function onSave() {
  emits('save', currentList.value.trim());
}

const { b } = useStyle('autocomplete-modal');
</script>

<style scoped lang="scss">
$block: 'autocomplete-modal';

.#{$block} {
  width: 100%;

  &__title {
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;
    margin-bottom: 16px;

    @include small-desktop {
      margin-bottom: 20px;
      font-size: 24px;
      font-weight: 700;
    }
  }

  &__name-offers {
    margin-top: 20px;
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 600;
    line-height: 120%;

    @include small-desktop {
      font-size: 18px;
      line-height: 140%;
    }
  }

  &__offers {
    margin-top: 12px;
    display: flex;
    flex-direction: column-reverse;
    gap: 10px;

    @include small-desktop {
      margin-top: 16px;
      gap: 14px;
    }
  }

  &__offers-text {
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
    cursor: pointer;
    transition: color 0.3s;

    @include small-desktop {
      font-size: 16px;
      line-height: 140%;
    }

    @include hover {
      color: color(bluebell);
    }
  }

  &__save-button {
    margin-top: 20px;
    width: 100%;
    height: 46px;
    @include small-desktop {
      height: 50px;
    }
  }
}
</style>
