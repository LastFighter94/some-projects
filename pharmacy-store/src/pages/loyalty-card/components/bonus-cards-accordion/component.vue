<template>
  <UiAccordion
    :is-arrow-visible="false"
    :is-default-open="false"
    :class="b('accordion')"
  >
    <template #header>
      <h4 :class="b('subtitle')">{{ $t('bonusProgram.levelDetails') }}</h4>
    </template>
    <UtilityReel
      :class="b('scroller')"
      drag-to-scroll
      scroll-to-clicked-element
    >
      <div :class="b('content')">
        <div v-for="card in cards" :key="card.name">
          <ul :class="b('bonuses-list')">
            <li>
              <UiIcon
                :name="card.icon as IconName"
                width="57"
                height="57"
                type="solid"
                is-filled
                :class="b('card-logo')"
              />
            </li>
            <li :class="b('card-title')">
              {{ $t('bonusProgram.clubCard') }} {{ card.name }}:
            </li>
            <li
              v-for="(bonus, index) in card.bonuses"
              :key="bonus.name"
              :class="b('card')"
            >
              <span :class="b('bonus-title')">{{ bonus.name }}:</span>
              <br
                v-if="
                  card.bonuses.length > 3 && index + 1 === card.bonuses.length
                "
                :class="b('wrap')"
              />
              <span
                :class="b('bonus-value')"
                :style="
                  card.bonuses.length > 3 && index + 1 === card.bonuses.length
                    ? {
                        display: 'block',
                        margin: '4px 0',
                      }
                    : null
                "
              >
                {{ bonus.value }}
              </span>
            </li>
          </ul>
        </div>
      </div>
    </UtilityReel>
  </UiAccordion>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { UiAccordion } from '@/shared/ui/accordion';
import { cards } from '@/pages/loyalty-card/model';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { UtilityReel } from '@/shared/ui/utility/reel';

const { b } = useStyle('loyalty-card-history');
</script>

<style scoped lang="scss">
$block: loyalty-card-history;

.#{$block} {
  margin-bottom: 40px;

  &__subtitle {
    @include fontBoldCapture;
    line-height: 19px;
    color: color(primary);
    text-decoration: underline;

    @include hover {
      color: color(secondary);
    }

    @include tablet {
      @include fontBoldRegular;
      line-height: 24px;
    }
  }

  &__accordion {
    min-width: 100%;
    margin-bottom: 16px;
  }

  &__content {
    width: 100%;
    padding-left: 0;
    display: flex;

    @include tablet {
      display: grid;
      grid-column-gap: 1.5vw;
      grid-template-columns: 1fr 1fr;
    }
  }

  &__card {
    max-width: 220px;
  }

  &__card-title {
    @include fontBoldRegular;
    line-height: 24px;
  }

  &__bonuses-list {
    list-style-type: none;
    padding-left: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 220px;
  }

  &__bonus-title {
    @include fontCapture;
    line-height: 20px;
    margin-right: 4px;
  }

  &__bonus-value {
    @include fontBoldCapture;
    line-height: 20px;
  }

  &__card-logo {
    min-width: 57px;
    margin: 24px 0 20px 0;
    color: color(primary);
  }
}

:deep(.ui-accordion__header) {
  border: none !important;
}
</style>
