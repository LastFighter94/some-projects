<template>
  <div :class="b(true)">
    <p :class="b('title')">
      Разрешение на дистанционную торговлю лекарственными препаратами,
      отпускаемых по рецептам
    </p>

    <div :class="b('description')">
      Разрешения на осуществление розничной торговли лекарственными препаратами
      для медицинского применения, отпускаемыми по рецепту на лекарственный
      препарат, дистанционным способом
      <span :class="b('license-info')">{{ getLicenseInfo }}</span>
    </div>
    <NuxtLink :to="registryLink" :class="b('link')">
      Реестр выданных разрешений на дистанционную торговлю рецептурными
      лекарственными препаратами
    </NuxtLink>

    <div :class="b('licenses')">
      <div
        v-for="(item, index) in getRecipeTradePermissionLicenses"
        :key="index"
        :class="b('license')"
      >
        <img
          v-for="(img, id) in item"
          :key="id"
          :src="img"
          alt=""
          :class="b('license-image')"
        />
      </div>
    </div>

    <div>
      <div :class="b('description')">
        Розничная торговля лекарственными препаратами, отпускаемыми по рецепту,
        дистанционным способом осуществляется в рамках эксперимента в период с 1
        марта 2023 года до 1 марта 2026 года в городе Москва и Московской
        области в в соответствии с
        <NuxtLink :class="b('link')" :to="orderLink">
          Приказом Министерства здравоохранения РФ от 1 февраля 2023 г. N 36н.
        </NuxtLink>
      </div>

      <NuxtLink :class="b('link')" :to="decreeLink">
        Постановления Правительства Российской Федерации от 22 февраля 2023 №
        292 «Об утверждении Положения о порядке проведения эксперимента по
        осуществлению розничной торговли лекарственными препаратами для
        медицинского применения, отпускаемым и по рецепту на лекарственный
        препарат, дистанционным способом»
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import {
  recipeTradePermissionLicenses366,
  recipeTradePermissionLicenses,
} from '@/pages/licenses/components/pharmaceutical-licenses/recipe-trade-permission/model';
import { useStyle } from '@/shared/lib/style';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const registryLink = ref(
  'https://roszdravnadzor.gov.ru/pages/drugs/licensing/prescription',
);

const orderLink = ref(
  'http://publication.pravo.gov.ru/Document/View/0001202302210037',
);

const decreeLink = ref('http://government.ru/docs/47857/');

const getLicenseInfo = computed(() => {
  return isDefaultTheme
    ? '№ ДТРПЭП-000011-М выдано 18.05.2023 г.'
    : ' № ДТРПЭП-000014-МО выдано 22.05.2023 г. и № ДТРПЭП-000019-М выдано16.06.2023 г.';
});

const getRecipeTradePermissionLicenses = computed(() => {
  return isDefaultTheme
    ? recipeTradePermissionLicenses366
    : recipeTradePermissionLicenses;
});

const { b } = useStyle('recipe-trade-permission');
</script>

<style scoped lang="scss">
$block: 'recipe-trade-permission';

.#{$block} {
  margin-bottom: 20px;

  &__link {
    text-decoration: none;
    color: color(primary);

    @include hover {
      color: color(secondary);
    }
  }

  &__license-image {
    width: 100%;
  }

  &__description {
    margin-bottom: 10px;
  }

  &__license-info {
    margin-bottom: 10px;
    @include fontBoldCapture;

    @include small-desktop {
      @include fontBoldRegular;
    }
  }
}

.#{$block}--theme--gz {
  @include fontCapture();

  @include small-desktop {
    @include fontRegular;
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

    &__licenses {
      margin-bottom: 20px;
    }

    &__license {
      width: 100%;
      display: flex;
      justify-content: flex-start;
    }

    &__license-image {
      max-width: 30%;
    }
  }
}

.#{$block}--theme--366 {
  @include fontRegular;
  .#{$block} {
    &__title {
      margin-bottom: 10px;
      @include fontMedH3;
    }

    &__license-image {
      max-width: 35%;
      width: 100%;
    }

    &__license {
      display: flex;
      justify-content: center;
    }
  }
}
</style>
