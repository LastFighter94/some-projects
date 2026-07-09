<template>
  <div :class="b(true)">
    <UiContainer :with-paddings="false">
      <div :class="b('content')">
        <div :class="b('logo')">
          <NuxtLink :to="routerPath.index()">
            <UiIcon
              :class="b('logo-icon')"
              :name="getLogo"
              width="90"
              height="32"
              is-filled
            />
          </NuxtLink>
        </div>
        <div :class="b('phone')">
          <UiIcon
            :name="IconName.CALL"
            width="24"
            height="24"
            :class="b('call-icon')"
          />
          <a :href="`tel:+${cleanPhoneNumber}`" :class="b('phone-link')">
            {{ phoneNumber }}
          </a>
        </div>
        <div :class="b('location')">
          <HeaderLocation
            @open-region-modal="isRegionAndGetMethodModalOpened = true"
          />
        </div>
      </div>

      <div :class="b('shop')">
        <UiIcon
          :name="IconName.ARROW_RIGHT"
          width="16"
          height="16"
          :class="b('arrow-left')"
        />
        <NuxtLink :to="routerPath.index()" :class="b('shop-text')">
          Назад к покупкам
        </NuxtLink>
      </div>
    </UiContainer>
  </div>

  <SelectRegionAndGetMethodModal
    v-if="isRegionAndGetMethodModalOpened"
    v-model:show="isRegionAndGetMethodModalOpened"
    @open-region-modal="isRegionModalOpened = true"
  />

  <SelectRegionModal
    v-if="isRegionModalOpened"
    v-model:show="isRegionModalOpened"
  />
</template>

<script setup lang="ts">
import { computed, ref, defineAsyncComponent } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { useCityStore } from '@/entities/city/store';
import { routerPath } from '@/router';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { UiContainer } from '@/shared/ui/blocks/container';
import { useStyle } from '@/shared/lib/style';
import { HeaderLocation } from '@/features/header/location';

const SelectRegionAndGetMethodModal = defineAsyncComponent(
  () => import('@/features/header/region-get-method-modal/component.vue'),
);

const SelectRegionModal = defineAsyncComponent(
  () => import('@/features/city/select-region-modal/component.vue'),
);

const isRegionModalOpened = ref(false);
const isRegionAndGetMethodModalOpened = ref(false);

function openModalRegion(): void {
  isRegionModalOpened.value = !isRegionModalOpened.value;
}

const cityStore = useCityStore();

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const phoneNumber = computed(() => {
  return isDefaultTheme ? '+7 (495) 797-63-36' : '+7 (499) 653-62-77';
});

const cleanPhoneNumber = computed(() => {
  return phoneNumber.value.replace(/\D/g, '');
});

const getLogo = computed(() => {
  return isDefaultTheme ? IconName.LOGO_366 : IconName.LOGO_GZ;
});

const { b } = useStyle('checkout-header');
</script>

<style scoped lang="scss">
$block: 'checkout-header';

.#{$block} {
  padding: 15px 16px 0 16px;

  @include tablet {
    box-shadow: 0 2px 18px 0 rgba(0, 0, 0, 0.04);
  }

  &__logo {
    @include tablet {
      order: 2;
    }
  }

  &__content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;

    @include desktop {
      max-width: 1130px;
      margin: auto;
    }

    @include tablet {
      flex-wrap: nowrap;
    }
  }

  &__location {
    display: flex;
    align-items: center;
    gap: 4px;
    border-top: 1px solid color('grey-whisper');
    width: 100%;
    padding-top: 8px;

    @include tablet {
      border-top: none;
      width: fit-content;
      padding: 0;
    }
  }

  &__location-text {
    @include fontBoldSmall;
    @include hover {
      color: color(secondary);
    }

    @include tablet {
      @include fontBoldCapture;
      line-height: 20px;
    }
  }

  &__location-icon {
    color: color(grey-dim);
  }

  &__shop {
    margin-top: 20px;
    color: color(primary);
    display: flex;
    align-items: center;
    gap: 4px;

    @include tablet {
      display: none;
    }
  }

  &__arrow-left {
    transform: rotate(180deg);
  }

  &__shop-text {
    @include fontMedCapture;
    text-decoration: none;
    color: color(primary);
  }

  &__phone {
    display: none;

    @include tablet {
      @include hover;
      @include fontMedCapture;
      line-height: 20px;
      order: 3;
      display: flex;
      align-items: center;
      gap: 4px;
    }
  }

  &__phone-link {
    text-decoration: none;
    color: color(mine-shaft);

    @include hover {
      color: color(primary);
    }
  }

  &__call-icon {
    color: color(grey-dim);
  }
}

.#{$block}--theme--gz {
  @include tablet {
    padding: 16px 40px;
  }

  .#{$block} {
    &__logo-icon {
      @include small-desktop {
        width: 160px !important;
        height: 38px !important;
      }
    }
  }
}

.#{$block}--theme--366 {
  @include tablet {
    padding: 12px 40px;
  }

  .#{$block} {
    &__shop-text {
      font-weight: 700;
    }

    &__logo-icon {
      @include small-desktop {
        width: 130px !important;
        height: 46px !important;
      }
    }
  }
}
</style>
