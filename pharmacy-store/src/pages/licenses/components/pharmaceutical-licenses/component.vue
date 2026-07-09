<template>
  <div :class="b(true)">
    <p :class="b('title')">Лицензии на фармацевтическую деятельность</p>

    <div :class="b('pharmaceutical-license')">
      <PharmaceuticalLicenseItem
        v-for="(license, index) in getPharmaceuticalLicensesInfo"
        :key="index"
        :license-info="license"
      />
    </div>

    <div>
      <p :class="b('remote-trade-title')">
        Разрешения на дистанционную торговлю
      </p>
      <RemoteTradePermissionItem
        v-for="(item, index) in getRemoteTradePermissionsInfo"
        :key="index"
        :license="item"
      />
    </div>

    <div>
      <RecipeTradePermission />
      <FederalAgenciesInfo />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import {
  remoteTradePermissionsInfo366,
  pharmaceuticalLicensesInfo366,
  remoteTradePermissionsInfo,
  pharmaceuticalLicensesInfo,
} from '@/pages/licenses/components/pharmaceutical-licenses/model';
import { FederalAgenciesInfo } from '@/pages/licenses/components/pharmaceutical-licenses/federal-agenices-info';
import { RecipeTradePermission } from '@/pages/licenses/components/pharmaceutical-licenses/recipe-trade-permission';
import { RemoteTradePermissionItem } from '@/pages/licenses/components/pharmaceutical-licenses/remote-trade-permission-item';
import { PharmaceuticalLicenseItem } from '@/pages/licenses/components/pharmaceutical-licenses/pharmaceutical-license-item';
import { useStyle } from '@/shared/lib/style';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const getPharmaceuticalLicensesInfo = computed(() => {
  return isDefaultTheme
    ? pharmaceuticalLicensesInfo366
    : pharmaceuticalLicensesInfo;
});

const getRemoteTradePermissionsInfo = computed(() => {
  return isDefaultTheme
    ? remoteTradePermissionsInfo366
    : remoteTradePermissionsInfo;
});

const { b } = useStyle('pharmaceutical-licenses');
</script>

<style scoped lang="scss">
$block: 'pharmaceutical-licenses';

.#{$block} {
  padding: 16px;

  @include tablet {
    padding: 0;
  }
}

.#{$block}--theme--gz {
  margin-bottom: 10px;
  @include small-desktop {
    border: 1px solid color(grey-concrete);
    margin-bottom: 20px;
    padding: 20px;
  }

  @include desktop {
    padding: 20px 24px;
  }

  .#{$block} {
    &__title {
      margin-bottom: 10px;
      @include fontMedH3Little;

      @include tablet {
        @include fontMedH2;
      }

      @include desktop {
        @include fontMed34;
      }
    }

    &__remote-trade-title {
      margin-bottom: 10px;
      @include fontMedH3;
    }

    &__pharmaceutical-license {
      margin-bottom: 20px;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__title {
      margin-bottom: 16px;
      @include fontH2;
    }

    &__remote-trade-title {
      margin-bottom: 10px;
      @include fontRegularH3;
    }
  }
}
</style>
