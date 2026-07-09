<template>
  <div :class="b(true)">
    <p>
      Разрешение на осуществление розничной торговли лекарственными препаратами
      для медицинского применения дистанционным способом
      <span :class="b('license-number')">
        {{ license.licenseInfo }}
      </span>
    </p>
    <NuxtLink v-if="license.link" :to="license.link" :class="b('link')">
      Реестр выданных разрешений на дистанционную торговлю лекарственными
      препаратами
    </NuxtLink>

    <div :class="b('images')">
      <img
        v-for="(image, index) in license.image"
        :key="index"
        :src="image"
        alt=""
        :class="b('license-image')"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { RemoteTradePermission } from '@/pages/licenses/components/pharmaceutical-licenses/model';
import { useStyle } from '@/shared/lib/style';

defineProps({
  license: {
    type: Object as PropType<RemoteTradePermission>,
    default: () => {},
  },
});

const { b } = useStyle('remote-trade-permission-item');
</script>

<style scoped lang="scss">
$block: 'remote-trade-permission-item';

.#{$block} {
  margin-bottom: 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;

  &__license-number {
    @include fontBoldCapture;

    @include small-desktop {
      @include fontBoldRegular;
    }
  }

  &__images {
    @include small-desktop {
      display: flex;
    }
  }

  &__license-image {
    max-width: 35%;
    width: 100%;
  }
}

.#{$block}--theme--gz {
  @include fontCapture();

  @include small-desktop {
    @include fontRegular;
  }
  .#{$block} {
    &__link {
      text-decoration: none;
      color: color(primary);

      @include hover {
        color: color(secondary);
      }
    }
  }
}

.#{$block}--theme--366 {
  @include fontRegular;
  .#{$block} {
    &__link {
      color: blue;
    }
  }
}
</style>
