<template>
  <section :class="b(true)">
    <h1 :class="b('privilege-title')">Какие уровни привилегий мне доступны?</h1>
    <p :class="b('privilege-text')">
      В Клубе 36,6 есть 4 уровня привилегий – White, Green, Blue и Black.
    </p>
    <p :class="b('privilege-text')">
      Переход с одного на другой происходит при достижении определенной суммы
      покупок за год.
    </p>

    <UtilityReel
      :class="b('cards-list')"
      drag-to-scroll
      scroll-to-clicked-element
    >
      <div
        v-for="(card, index) in cards"
        :key="index"
        is-tab-item
        :class="b('card-block')"
      >
        <UiIcon
          :class="b('card-icon')"
          :name="card.icon"
          width="230"
          height="165"
          type="solid"
          is-filled
        />

        <template
          v-for="(description, index) in card.descriptions"
          :key="description.title"
        >
          <h4
            :class="[
              index === 0
                ? b('card-description-title')
                : b('card-description-subtitle'),
              !description.text ? 'bold-regular' : '',
            ]"
          >
            {{ description.title }}
          </h4>
          <p v-if="description.text" :class="b('card-description-text')">
            {{ description.text }}
          </p>
        </template>
      </div>
    </UtilityReel>
  </section>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { UiIcon } from '@/shared/ui/icon';
import { cards } from '@/pages/pravila-programmy/model';
import { UtilityReel } from '@/shared/ui/utility/reel';

const { b } = useStyle('cards-section');
</script>

<style scoped lang="scss">
$block: cards-section;

.#{$block} {
  padding: 40px 16px;

  &__privilege-title {
    @include fontBoldH3;
    line-height: 32px;
    color: color(white-light);
    margin-bottom: 12px;

    @include tablet {
      @include fontH2;
      line-height: 36px;
      text-align: center;
      margin-bottom: 20px;
    }
  }

  &__privilege-text {
    @include fontCapture;
    line-height: 19px;
    color: color(white-light);

    @include tablet {
      @include fontRegular15;
      line-height: 22px;
      text-align: center;
    }

    @include small-desktop {
      @include fontRegular;
      line-height: 24px;
    }
  }

  &__cards-list {
    padding-top: 25px;
    display: flex;
    width: 100%;
    max-width: 1400px;

    @include desktop {
      margin: 0 auto;
      padding: 80px 100px;
    }
  }

  :deep(.utility-reel__wrapper) {
    @include desktop {
      width: 100%;
      justify-content: space-between;
    }
  }

  &__card-block {
    max-width: 230px;
    margin-left: 0;
  }

  &__card-icon {
    margin-bottom: 24px;
  }

  &__card-description-title,
  &__card-description-subtitle {
    color: color(white-light);
    margin-bottom: 2px;
    padding-left: 23px;
  }

  &__card-description-subtitle {
    @include fontBoldRegular;
    line-height: 20px;
  }

  &__card-description-title {
    @include fontBoldH4;
    line-height: 24px;
  }

  .bold-regular {
    @include fontBoldRegular;
  }

  &__card-description-text {
    @include fontCapture;
    line-height: 20px;
    color: color(white-light);
    margin-bottom: 12px;
    padding-left: 23px;
  }
}
</style>
