<template>
  <UiContainer>
    <div :class="b(true)">
      <HydrationObserver id="home-letter-block" :init="getLetters">
        <template #default="{ data }">
          <div v-if="data" :class="b('head')">
            <p :class="b('title')">Препараты по алфавиту</p>
          </div>
          <div v-if="data" :class="b('content')">
            <div :class="b('letters')">
              <NuxtLink
                :class="
                  b('letter', getDynamicClasses(Boolean(data && data.num)))
                "
                :to="
                  Boolean(data && data.num)
                    ? routerPath.ospLitteraId(String(0))
                    : ''
                "
              >
                0-9
              </NuxtLink>

              <NuxtLink
                v-for="(val, letter) in data?.en || []"
                :key="letter"
                :class="b('letter', getDynamicClasses(Boolean(val)))"
                :to="
                  Boolean(val) ? routerPath.ospLitteraId(String(letter)) : ''
                "
              >
                {{ letter }}
              </NuxtLink>
            </div>
            <div :class="b('letters')">
              <NuxtLink
                v-for="(val, letter) in data?.ru || []"
                :key="letter"
                :class="b('letter', getDynamicClasses(Boolean(val)))"
                :to="
                  Boolean(val) ? routerPath.ospLitteraId(String(letter)) : ''
                "
              >
                {{ letter }}
              </NuxtLink>
            </div>
          </div>
        </template>
      </HydrationObserver>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { routerPath } from '@/router';
import { UiContainer } from '@/shared/ui/blocks/container';
import { useStyle } from '@/shared/lib/style';
import { ospApi } from '@/entities/osp';
import { HydrationObserver } from '@/features/hydration-observer';

const { b } = useStyle('home-letters');

function getLetters() {
  return ospApi.getLetters();
}

function getDynamicClasses(hasItems: boolean) {
  return {
    primary: hasItems,
    grey: !hasItems,
  };
}
</script>

<style scoped lang="scss">
$block: 'home-letters';

.#{$block} {
  &__title {
    line-height: 28px;

    @include small-desktop {
      font-size: 28px !important;
      line-height: 36px !important;
    }
  }

  &__letters {
    display: flex;
    flex-wrap: wrap;
  }

  &__letter {
    text-decoration: none;
  }

  &__letter--grey {
    color: color(grey-nobel);
  }
}

.#{$block}--theme--366 {
  margin-top: 20px;
  padding: 0 16px;
  display: flex;
  flex-direction: column;

  @include tablet {
    padding: 0;
  }

  @include small-desktop {
    margin-top: 41px;
    gap: 24px;
  }

  .#{$block} {
    &__head {
      margin: 0 -16px;
      padding: 0 16px 13px 16px;
      border-bottom: 1px solid color(grey-concrete);

      @include small-desktop {
        padding: 0 16px;
        border-bottom: none;
      }
    }

    &__title {
      @include fontMedH3Little;
      line-height: 30px;

      @include tablet {
        @include fontMedH2;
        line-height: 30px;
      }

      @include small-desktop {
        @include fontMedH1;
        line-height: normal;
        border-bottom: 1px solid color(grey-concrete);
        margin-bottom: 30px;
        padding-bottom: 20px;
      }
    }

    &__letters {
      column-gap: 18px;
      margin-top: 12px;

      @include small-desktop {
        column-gap: 4px;
      }
    }

    &__letter {
      font-size: 16px;
      font-weight: 700;
      line-height: 24px;

      @include small-desktop {
        width: 36px;
      }
    }

    &__letter--primary {
      color: color(primary);

      @include hover {
        color: color(secondary);
      }
    }
  }
}

.#{$block}--theme--gz {
  padding: 0 16px;
  margin-top: 32px;

  @include tablet {
    padding: 0;
  }

  @include small-desktop {
    margin-top: 44px;
  }
  .#{$block} {
    &__title {
      font-size: 24px;
      font-weight: 500;
    }

    &__content {
      margin-top: 20px;
      display: flex;
      flex-direction: column;
      gap: 4px;

      @include small-desktop {
        margin-top: 24px;
      }
    }

    &__letters {
      gap: 4px;
    }

    &__letter {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 36px;
      height: 36px;
      background-color: color(grey-concrete);
      border-radius: 6px;
      font-weight: 600;
    }

    &__letter--primary {
      color: color(primary);
    }
  }
}
</style>
