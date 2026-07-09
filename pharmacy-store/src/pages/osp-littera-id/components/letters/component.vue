<template>
  <div :class="b(true)">
    <div :class="b('letters')">
      <div :class="b('letters-english')">
        <NuxtLink
          :class="
            b(
              'letter',
              getDynamicClasses(Boolean(unionLetters && unionLetters.num)),
            )
          "
          :to="
            Boolean(unionLetters && unionLetters.num)
              ? routerPath.ospLitteraId(String(0))
              : ''
          "
        >
          0-9
        </NuxtLink>

        <NuxtLink
          v-for="(val, letter) in unionLetters?.en || []"
          :key="letter"
          :class="b('letter', getDynamicClasses(Boolean(val)))"
          :to="Boolean(val) ? routerPath.ospLitteraId(String(letter)) : ''"
        >
          {{ letter }}
        </NuxtLink>
      </div>
      <div :class="b('letters-russian')">
        <NuxtLink
          v-for="(val, letter) in unionLetters?.ru || []"
          :key="letter"
          :class="b('letter', getDynamicClasses(Boolean(val)))"
          :to="Boolean(val) ? routerPath.ospLitteraId(String(letter)) : ''"
        >
          {{ letter }}
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { routerPath } from '@/router';
import { useStyle } from '@/shared/lib/style';
import { OspLettersResponse } from '@/entities/osp';

defineProps({
  unionLetters: {
    type: Object as PropType<OspLettersResponse>,
    default: () => {},
  },
});

function getDynamicClasses(hasItems: boolean) {
  return {
    primary: hasItems,
    grey: !hasItems,
  };
}

const { b } = useStyle('osp-letters');
</script>

<style scoped lang="scss">
$block: 'osp-letters';

.#{$block} {
  display: none;

  @include tablet {
    display: block;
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

  &__letters-english {
    display: flex;
    gap: 16px;
    p:first-child {
      margin-right: 32px;
    }
  }

  &__letters-russian {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
  }

  &__letter--primary {
    color: color(primary);

    @include hover {
      color: color(secondary);
    }
  }

  &__letter {
    font-size: 16px;
    font-weight: 700;
    text-decoration: none;
  }

  &__letter--grey {
    color: color(grey-nobel);
  }
}

.#{$block}--theme--gz {
  @include tablet {
    margin: 0 -20px;
    padding: 32px 20px;
  }

  @include small-desktop {
    margin: 0;
    padding: 32px 20px;
  }

  .#{$block} {
    &__letters {
    }
  }
}

.#{$block}--theme--366 {
  padding: 32px 20px;
  .#{$block} {
  }
}
</style>
