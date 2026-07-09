<template>
  <div :class="b(true)">
    <NuxtLink :class="b('link')" :to="routerPath.licenses()">
      Лицензия на осуществление фармацевтической деятельности
    </NuxtLink>
    <div
      v-for="(requisite, index) in aboutUsRequisites"
      :key="index"
      :class="b('requisite')"
    >
      <p :class="b('title')">{{ requisite.companyName }}</p>
      <p>Юридический адрес: {{ requisite.address }}</p>
      <p>ИНН {{ requisite.inn }}</p>
      <p>ОГРН {{ requisite.ogrn }}</p>
      <p>Р/С {{ requisite.rs }}</p>
      <p>К/С {{ requisite.ks }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { aboutUsRequisites } from '@/pages/about-us/components/requisites/model';
import { useStyle } from '@/shared/lib/style';
import { routerPath } from '@/router';

const { b } = useStyle('about-us-requisites');
</script>

<style scoped lang="scss">
$block: 'about-us-requisites';

.#{$block} {
  &__link {
    @include fontMedCapture;

    color: color(primary);
    text-decoration: none;

    @include hover {
      color: color(secondary);
    }

    @include small-desktop {
      @include fontMedRegular(24px);
    }
  }
  &__requisite {
    @include fontCapture(19px);

    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-bottom: 20px;

    @include small-desktop {
      @include fontRegular;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__title {
      margin-top: 15px;
      @include fontMedH2;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__title {
      @include fontH4;

      @include small-desktop {
        @include fontMedH3;
      }
    }

    &__image {
      margin-bottom: 10px;
    }
  }
}
</style>
