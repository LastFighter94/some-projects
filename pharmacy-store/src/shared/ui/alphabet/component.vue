<template>
  <div :class="b(true)">
    <div :class="b('letters')">
      <div v-for="(alphabet, i) in list" :key="i" :class="b('letters-line')">
        <div v-if="i === 0" :class="b('special-letters')">
          <div
            v-for="(button, index) in mobileButtons"
            :key="index + button.type"
            :class="
              b('letter', {
                ...button.modifiers,
                active: activeSection === button.type,
              })
            "
            @click="selectSection(button.type)"
          >
            {{ $t(button.name) }}
          </div>
        </div>
        <div
          v-for="({ isActive, letter }, index) in alphabet"
          :key="index"
          :class="b('letter', getDynamicClasses(isActive))"
          @click="selectSection(letter, isActive)"
        >
          {{ letter }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import {
  AlphabetEventNames,
  AlphabetEvents,
  AlphabeticalList,
  AlphabetSectionType,
  AlphabetSectionTypeProp,
} from './model.ts';

const props = defineProps({
  list: {
    type: Array as PropType<AlphabeticalList[]>,
    default: () => [],
  },
  showAll: {
    type: Boolean,
    default: false,
  },
  showNumbers: {
    type: Boolean,
    default: false,
  },
  activeSection: {
    type: String as PropType<AlphabetSectionTypeProp>,
    default: 'all',
  },
});
const emit = defineEmits<AlphabetEvents>();

const mobileButtons = computed(() => {
  const buttons: {
    type: AlphabetSectionType;
    modifiers:
      | { primary: boolean; button: boolean }
      | { mobile: boolean; button: boolean };
    name: string;
  }[] = [];
  const buttonClasses = {
    primary: true,
    button: true,
  };
  const mobileButtonClasses = {
    mobile: true,
    button: true,
  };
  const hasRussianActive = props.list.some((list) =>
    list.some((item) => /^[А-ЯЁ]/.test(item.letter) && item.isActive),
  );
  const hasEnglishActive = props.list.some((list) =>
    list.some((item) => /^[A-Z]/.test(item.letter) && item.isActive),
  );

  if (props.showAll) {
    buttons.push({
      type: AlphabetSectionType.ALL,
      modifiers: buttonClasses,
      name: 'ui.alphabet.all',
    });
  }
  if (props.showNumbers) {
    buttons.push({
      type: AlphabetSectionType.NUMBER,
      modifiers: buttonClasses,
      name: 'ui.alphabet.number',
    });
  }
  if (hasRussianActive) {
    buttons.push({
      type: AlphabetSectionType.RUS,
      modifiers: mobileButtonClasses,
      name: 'ui.alphabet.rus',
    });
  }
  if (hasEnglishActive) {
    buttons.push({
      type: AlphabetSectionType.ENG,
      modifiers: mobileButtonClasses,
      name: 'ui.alphabet.eng',
    });
  }

  return buttons;
});

function getDynamicClasses(isActive: boolean) {
  return {
    primary: isActive,
    grey: !isActive,
  };
}
function selectSection(letter: AlphabetSectionTypeProp, isActive = true) {
  if (isActive) {
    emit(AlphabetEventNames.UPDATE_SELECTED_SECTION, letter);
  }
}

const { b } = useStyle('alphabet');
</script>

<style scoped lang="scss">
$block: 'alphabet';

.#{$block} {
  @include tablet {
    border-top: 1px solid color(grey-concrete);
  }

  &__letters {
    display: flex;
    flex-direction: column;
    gap: 16px;

    @include desktop {
      margin-left: 205px;
    }
  }

  &__letters-line,
  &__special-letters {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;

    @include tablet {
      gap: 16px;
    }
  }

  &__special-letters {
    margin-right: 20px;
  }

  &__letter {
    @include fontBoldRegular;
    display: none;
    text-decoration: none;
    text-transform: uppercase;

    @include tablet {
      display: block;
    }
  }

  &__letter--button {
    @include fontCapture;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 65px;
    height: 34px;
    color: color(mine-shaft);
    border: 1px solid color(grey-whisper);

    @include tablet {
      @include fontBoldRegular;
      display: block;
      width: auto;
      height: auto;
      color: initial;
      border: none;
    }
  }
  &__letter--button.#{$block}__letter--primary {
    color: color(mine-shaft);

    @include tablet {
      color: color(primary);
    }
  }
  &__letter--button.#{$block}__letter--active {
    font-weight: 700;
    color: color(primary);
    border-color: color(primary);
    border-width: 2px;
  }
  &__letter--mobile {
    @include tablet {
      display: none;
    }
  }

  &__letter--primary {
    color: color(primary);

    @include hover {
      color: color(secondary);
    }
  }
  &__letter--grey {
    color: color(grey-nobel);
  }
}

.#{$block}--theme--gz {
  padding: 0 10px;

  @include tablet {
    margin: 0 -20px;
    padding: 32px 20px;
  }

  @include small-desktop {
    margin: 0;
    padding: 32px 20px;
  }
}

.#{$block}--theme--366 {
  padding: 0 15px;

  @include tablet {
    padding: 32px 20px;
  }

  .#{$block} {
    &__letter--button {
      border-radius: 16px;
    }
  }
}
</style>
