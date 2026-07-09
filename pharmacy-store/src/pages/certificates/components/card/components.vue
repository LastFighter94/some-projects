<template>
  <div :class="b(true)">
    <p :class="b('id')">{{ data.id }}</p>
    <p :class="b('text')" v-html="data.text" />
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { CertificatesCard } from '@/pages/certificates/model';

defineProps({
  data: {
    type: Object as PropType<CertificatesCard>,
    default: () => {},
  },
});

const { b } = useStyle('certificates-card');
</script>

<style scoped lang="scss">
$block: 'certificates-card';

.#{$block} {
  display: flex;
}

.#{$block}--theme--366 {
  border-bottom: 1px solid color(grey-concrete);
  padding: 0 10px 10px 0;
  .#{$block} {
    &__id {
      @include fontBoldH1Little;
      color: #f10e2c;
      margin-right: 32px;

      @include tablet {
        margin-right: 12px;
        font-size: 48px;
      }
    }

    &__text {
      @include fontCapture;
      margin-top: 5px;
      margin-left: 43px;
      line-height: 18px;
      padding: 10px 10px 10px 0;

      @include tablet {
        @include fontRegular;
        margin: 12px 0 0 0;
        line-height: 20px;
        min-height: 67px;
      }
    }

    .link {
      text-decoration: none;
      color: color(primary);
      font-size: 14px;
      font-weight: normal;
      line-height: 19px;

      @include hover {
        color: color(secondary);
      }

      @include tablet {
        font-size: 18px;
        line-height: 24px;
      }
    }
  }
}

.#{$block}--theme--gz {
  align-items: center;
  gap: 12px;
  margin-top: 8px;

  .#{$block} {
    &__id {
      display: flex;
      align-items: center;
      justify-content: center;
      min-width: 30px;
      height: 30px;
      border-radius: 50%;
      color: #fff;
      font-size: smaller;
      background-color: color(primary);
    }

    &__text {
      @include fontCapture;
      line-height: 19px;

      @include tablet {
        @include fontRegular15;
        line-height: 22px;
      }
    }
  }
}
</style>
