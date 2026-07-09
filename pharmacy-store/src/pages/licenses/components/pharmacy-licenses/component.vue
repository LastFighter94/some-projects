<template>
  <div :class="b(true)">
    <p :class="b('title')">Лицензии</p>

    <div>
      <img
        v-for="(image, index) in licenses"
        :key="index"
        :src="image"
        alt=""
        :class="b('license-image')"
      />
    </div>

    <div>
      <div
        v-for="(license, index) in licensesRemoteTradePermission"
        :key="index"
      >
        <p :class="b('remote-trade-title')">
          Разрешения на дистанционную торговлю
        </p>
        <RemoteTradePermissionItem :license="license" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { RemoteTradePermissionItem } from '@/pages/licenses/components/pharmaceutical-licenses/remote-trade-permission-item';
import { licensesRemoteTradePermission } from '@/pages/licenses/components/pharmacy-licenses/model';
import LicenseOne from '@/public/licenses/gz/licenses/license-1.jpg';
import LicenseTwo from '@/public/licenses/gz/licenses/license-2.jpg';
import LicenseThree from '@/public/licenses/gz/licenses/license-3.jpg';
import { useStyle } from '@/shared/lib/style';

const licenses = ref([LicenseOne, LicenseTwo, LicenseThree]);

const { b } = useStyle('pharmacy-licenses');
</script>

<style scoped lang="scss">
$block: 'pharmacy-licenses';

.#{$block} {
  padding: 16px;

  @include tablet {
    padding: 0;
  }
}

.#{$block}--theme--gz {
  @include small-desktop {
    border: 1px solid color(grey-concrete);
    padding: 20px;
  }

  @include desktop {
    padding: 20px 24px;
  }
  .#{$block} {
    &__title {
      margin-bottom: 20px;
      @include fontMedH3Little;

      @include tablet {
        @include fontMedH2;
      }

      @include desktop {
        @include fontMed34;
      }
    }

    &__license-image {
      max-width: 30%;
      width: 100%;
    }

    &__remote-trade-title {
      margin-bottom: 10px;
      @include fontMedH3;
    }
  }
}
</style>
