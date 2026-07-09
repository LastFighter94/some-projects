<template>
  <div :class="b(true)">
    <img :src="getSpecImage" alt="" loading="lazy" :class="b('img')" />
    <div :class="b('wrapper')">
      <img
        :src="getBadgeImage"
        alt=""
        loading="lazy"
        :class="b('img-badge-mobile')"
      />
      <p :class="b('text-spec')">Проверено специалистом</p>

      <p :class="b('text-bold')">
        {{
          isGzTheme
            ? 'Бекназарян Роман Андреевич'
            : 'Чепурнова Наталья Александровна'
        }}
      </p>
      <p :class="b('text')">
        {{
          isGzTheme
            ? 'Фармацевт, стаж с 2015 года'
            : 'Провизор, стаж с 2013 года'
        }}
      </p>
      <p v-if="isDefaultTheme" :class="b('text-desc')">
        Образование: НОУ ВПО Медицинский университет «РЕАВИЗ»
      </p>
    </div>
    <img
      v-if="isGzTheme"
      :src="BadgeBgGz"
      alt=""
      loading="lazy"
      :class="b('badge-bg')"
    />
    <img :src="getBadgeImage" alt="" loading="lazy" :class="b('img-badge')" />
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import Spec366 from '@/public/placeholder/specialist/366.png';
import SpecGz from '@/public/placeholder/specialist/gz.png';
import Badge366 from '@/public/placeholder/366/badge.png';
import BadgeGz from '@/public/placeholder/gz/badge.png';
import BadgeBgGz from '@/public/placeholder/gz/badge-bg.png';

const {
  public: { isGzTheme, isDefaultTheme },
} = useRuntimeConfig();

const getBadgeImage = isGzTheme ? BadgeGz : Badge366;
const getSpecImage = isGzTheme ? SpecGz : Spec366;

const { b } = useStyle('product-description-badge');
</script>

<style scoped lang="scss">
$block: product-description-badge;

.#{$block} {
  &__text {
    @include fontCapture;
    line-height: 20px;
    color: color(mine-shaft);
  }
}

.#{$block}--theme--366 {
  position: relative;
  width: calc(100% - 32px);
  margin: 16px auto;
  height: fit-content;
  overflow: hidden;
  background: linear-gradient(
    330deg,
    rgba(223, 241, 255, 0.6) 32.05%,
    rgba(149, 195, 244, 0.6) 94.65%
  );
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 12px;
  border-radius: 8px;

  @include tablet {
    width: 600px;
    height: 138px;
    margin: 0;
    flex-direction: row;
    padding: 20px;
    background: linear-gradient(
      30deg,
      rgba(223, 241, 255, 0.5) 37.24%,
      rgba(149, 195, 244, 0.7) 110%
    );
    gap: 16px;
  }

  .#{$block} {
    &__fontRegular {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    &__text-spec {
      @include fontCapture;
      line-height: 20px;
      color: color(primary);

      @include tablet {
        @include fontRegular;
        line-height: 24px;
      }
    }

    &__text-bold {
      @include fontBoldCapture;
      line-height: 20px;
      color: #333;

      @include tablet {
        @include fontBold18;
        line-height: 24px;
      }
    }

    &__text-desc {
      @include fontCapture;
      line-height: 20px;
      color: color(grey-dim);
    }

    &__img {
      width: 84px;
      height: 84px;
    }

    &__img-badge {
      position: absolute;
      width: 92px;
      height: 80px;
      top: 20px;
      right: 10px;
      display: none;

      @include tablet {
        display: block;
      }
    }

    &__img-badge-mobile {
      width: 31px;
      height: 27px;
      display: block;
      position: absolute;
      left: 0;
      top: 0;

      @include tablet {
        display: none;
      }
    }

    &__wrapper {
      position: relative;
      padding-left: 32px;

      @include tablet {
        padding: 0;
      }
    }
  }
}

.#{$block}--theme--gz {
  position: relative;
  width: calc(100% - 32px);
  margin: 16px auto;
  height: fit-content;
  overflow: hidden;
  background: linear-gradient(
    210deg,
    #e0f6f2 32.05%,
    rgba(28, 210, 174, 0.6) 110%
  );
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 12px;
  border-radius: 8px;

  @include tablet {
    width: 565px;
    height: 120px;
    margin: 32px 0 0 0;
    flex-direction: row;
    padding: 20px;
    gap: 16px;
    background: linear-gradient(102.36deg, #e7f1fb 17.97%, #e0f6f2 100%);
  }

  .#{$block} {
    &__img {
      width: 76px;
      height: 76px;
    }

    &__text-bold {
      @include fontMedRegular;
      line-height: 24px;
      color: #333;
    }

    &__badge-bg {
      position: absolute;
      top: 4px;
      right: 0;
      height: 100%;
      display: none;

      @include tablet {
        display: block;
      }
    }

    &__img-badge {
      position: absolute;
      width: 81px;
      height: 81px;
      top: 20px;
      right: 26px;
      display: none;

      @include tablet {
        display: block;
      }
    }

    &__img-badge-mobile {
      width: 29px;
      height: 26px;
      display: block;
      position: absolute;
      left: 0;
      top: 0;

      @include tablet {
        display: none;
      }
    }

    &__wrapper {
      position: relative;
      padding-left: 32px;

      @include tablet {
        padding: 0;
      }
    }

    &__text-spec {
      @include fontMedCapture;
      line-height: 20px;
      color: color(primary-hover);

      @include tablet {
        @include fontMedRegular;
        line-height: 24px;
      }
    }
  }
}
</style>
