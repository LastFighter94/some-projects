<template>
  <UiContainer>
    <UtilityReel
      :class="b('utility-reel')"
      drag-to-scroll
      scroll-to-clicked-element
    >
      <div :class="b('badges')">
        <div
          v-for="(badge, index) in badgesMockData"
          :key="index"
          :class="b('item')"
          is-tab-item
        >
          <UiIcon
            :name="badge.icon"
            width="54"
            height="54"
            :class="b('icon')"
            sizes-via-css
          />
          <div :class="b('description')">
            <p :class="b('title')">{{ badge.title }}</p>
            <p :class="b('text')">
              {{ badge.text }}
              <a v-if="badge.link" :class="b('link')">{{ badge.link }}</a>
            </p>
          </div>
        </div>
      </div>
    </UtilityReel>
  </UiContainer>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { UtilityReel } from '@/shared/ui/utility/reel/index.ts';
import { UiIcon } from '@/shared/ui/icon';
import { badgesMockData } from '@/pages/home/components/gz/badge/model';
import { UiContainer } from '@/shared/ui/blocks/container';

const { b } = useStyle('home-badge');
</script>

<style scoped lang="scss">
$block: 'home-badge';

.#{$block} {
  &__utility-reel {
    width: 100%;
  }

  &__badges {
    display: flex;
    gap: 8px;
    margin-top: 16px;
    padding: 16px;
    background: #f5f7fb;

    @include tablet {
      border-radius: 8px;
    }

    @include small-desktop {
      padding: 24px;
    }

    @include desktop {
      padding: 24px 40px;
      gap: 24px;
      width: 100%;
    }
  }

  &__item {
    display: flex;
    align-items: center;
    padding: 16px 6px;
    gap: 12px;
    border-radius: 12px;
    background: color(white-light);
    box-shadow: 0 5px 15px 0 rgba(0, 0, 0, 0.08);
    // max-width: 296px;

    @include small-desktop {
      padding: 12px 6px 12px 12px;
      gap: 12px;
    }

    @include desktop {
      max-width: none;
      // width: 328px;
    }

    @include over-desktop {
      padding: 16px 6px 16px 12px;
      // width: 350px;
    }
  }

  &__icon {
    color: color(primary);
    width: 40px;
    height: 40px;
    flex: 0 0 auto;

    @include small-desktop {
      width: 54px;
      height: 54px;
    }
  }

  &__description {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__title {
    color: color(mine-shaft);
    font-weight: 500;
    line-height: 24px;
  }

  &__text {
    color: color(mine-shaft);
    font-size: 14px;
    font-weight: 400;
    line-height: 20px;
  }

  &__link {
    color: color(primary);
    font-size: 14px;
    font-weight: 400;
    line-height: 20px;
    text-decoration-line: underline;
    text-decoration-color: color(primary);
  }
}
</style>
