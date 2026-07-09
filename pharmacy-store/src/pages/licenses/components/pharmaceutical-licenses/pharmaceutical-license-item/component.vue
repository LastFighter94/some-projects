<template>
  <div :class="b(true)">
    <div :class="b('description')">
      <p>
        Общество с ограниченной ответственностью {{ licenseInfo.organization }}
      </p>
      <p>Адрес места нахождения - {{ licenseInfo.address }}</p>
      <p>ОГРН - {{ licenseInfo.ogrn }}</p>
      <p>
        Идентификационный номер налогоплательщика: {{ licenseInfo.taxpayerId }}
      </p>
      <p>
        Лицензия на осуществление фармацевтической деятельности в сфере
        обращения лекарственных средств для медицинского применения
        <span :class="b('license-number')">
          {{ licenseInfo.licenseInfo }}
        </span>
      </p>

      <NuxtLink :to="licenseInfo.link" :class="b('link')">
        Реестр лицензий Федеральной службы по надзору в сфере здравоохранения
      </NuxtLink>
    </div>

    <div>
      <img
        v-for="(image, index) in licenseInfo.licenseImages"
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
import { PharmaceuticalLicense } from '@/pages/licenses/components/pharmaceutical-licenses/model';
import { useStyle } from '@/shared/lib/style';

defineProps({
  licenseInfo: {
    type: Object as PropType<PharmaceuticalLicense>,
    default: () => {},
  },
});

const { b } = useStyle('pharmaceutical-license-item');
</script>

<style scoped lang="scss">
$block: 'pharmaceutical-license-item';

.#{$block} {
  &__description {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  &__license-image {
    max-width: 30%;
    width: 100%;
  }

  &__link {
    margin-bottom: 10px;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__description {
      @include fontCapture();

      @include small-desktop {
        @include fontRegular;
      }
    }

    &__license-number {
      @include fontBoldCapture;

      @include small-desktop {
        @include fontBoldRegular;
      }
    }

    &__link {
      color: color(primary);
      text-decoration: none;
      @include hover {
        color: color(secondary);
      }
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__description {
      @include fontCapture();
    }

    &__license-number {
      @include fontBoldCapture;
    }

    &__link {
      color: #007fdb;

      @include small-desktop {
        @include fontRegular;
      }
    }
  }
}
</style>
