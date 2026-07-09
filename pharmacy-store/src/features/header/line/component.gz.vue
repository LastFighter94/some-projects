<template>
  <div :class="b()">
    <UiContainer :class="b('inner-container')">
      <div :class="b('left')">
        <div :class="b('location')">
          <HeaderLocation @open-region-modal="emit('openRegionModal')" />
        </div>
      </div>
      <nav :class="b('navigation')">
        <template v-for="(nav, index) in headerLineLinksGz()" :key="index">
          <NuxtLink
            v-if="nav.href"
            :class="
              b('navigation__item', {
                sale: index === 0,
                'sale-lot': !!isLotTheme && index === 0,
              })
            "
            :to="nav.href"
          >
            {{ nav.name }}
          </NuxtLink>

          <span
            v-else
            :class="b('navigation__item')"
            @click="certificatesModalShown = true"
          >
            {{ nav.name }}
          </span>
        </template>
      </nav>
      <div :class="b('phone')">
        <UiIcon
          :class="b('phone-icon')"
          width="20"
          height="20"
          :name="IconName.CALL"
        />
        <p :class="b('phone-number')">
          <a
            :href="`tel:${getPhone().replace(/\s+/g, '')}`"
            :class="b('phone-link')"
          >
            {{ getPhone() }}
          </a>
          <span :class="b('phone-text')">| круглосуточно</span>
        </p>
      </div>

      <CertificatesModal
        v-if="certificatesModalShown"
        v-model:show="certificatesModalShown"
      />
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { useCityStore } from '@/entities/city/store';
import { UiContainer } from '@/shared/ui/blocks/container';
import { useFavoriteStore } from '@/entities/favorite/store';
import { headerLineLinksGz } from '@/features/header/line/model';
import getPhone from '@/entities/common/phones/composables/get-phone';
import { CertificatesModal } from '@/features/header/certificates-modal';
import { PharmacyLogo } from '@/features/map/pharmacy-logo';
import { HeaderLocation } from '@/features/header/location';

const cityStore = useCityStore();
const favoriteStore = useFavoriteStore();
const {
  public: { isLotTheme },
} = useRuntimeConfig();

const certificatesModalShown = ref(false);

const { b } = useStyle('header-line-gz');
const emit = defineEmits(['openRegionModal', 'openFavoriteModal']);
</script>

<style scoped lang="scss">
$block: 'header-line-gz';

.#{$block} {
  display: none;
  padding: 8px 0;
  border-bottom: 1px solid color(grey-concrete);
  max-width: 100vw;
  overflow: hidden;

  @include small-desktop {
    display: block;
  }

  &__remove-pharmacy {
    margin-left: 10px;
    color: color(black-dark, 0.8);
    transition: color 0.25s;
    cursor: pointer;

    @include hover {
      color: color(black-dark, 0.5);
    }
  }
  &__inner-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
  }

  &__left {
    display: flex;
    align-items: center;
    gap: 18px;
  }

  &__location {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  &__favorite {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  &__left-text {
    color: color(mine-shaft);
    white-space: nowrap;
    display: flex;
    align-items: center;
    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
  }

  &__green {
    color: color(primary);
    margin-left: 4px;
    cursor: pointer;

    @media (min-width: 1025px) {
      &:hover {
        color: color(secondary);
      }
    }

    @include hover {
      color: color(secondary);
    }
  }

  &__left-icon {
    color: color(mine-shaft);
  }

  &__navigation {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 4px 20px;
    flex-wrap: nowrap;

    &__item {
      @include fontMedCapture;
      white-space: nowrap;
      color: color(mine-shaft);
      text-decoration: none;

      @include hover {
        color: color(primary);
      }
    }

    &__item--sale {
      padding: 2px 6px;
      border-radius: 4px;
      background: #ffe68f;

      &-lot {
        background-color: color(primary-second);
        color: color(white-light);

        @include hover {
          color: color(white-light);
        }
      }
    }
  }

  &__phone {
    margin-left: 20px;
    display: flex;
    gap: 4px;
    align-items: center;
  }

  &__phone-icon {
    color: color(grey-dim);
  }

  &__phone-number {
    display: flex;
    align-items: center;
    white-space: nowrap;
    color: color(mine-shaft);
    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
  }

  &__phone-text {
    color: color(mine-shaft);
    font-size: 12px;
    font-weight: 400;
    line-height: 16px;
    margin-left: 4px;
  }

  &__phone-link {
    color: inherit;
    text-decoration: none;

    @include hover {
      color: color(primary);
    }
  }
}
</style>
