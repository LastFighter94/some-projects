<template>
  <div :class="b()">
    <p :class="b('text')">
      Пожалуйста, перед оформлением брони на сайте
      <NuxtLink :to="routerPath.index()" :class="b('link')">
        www.gorzdrav.org
      </NuxtLink>
      внимательно ознакомьтесь с условиями настоящего Соглашения.
    </p>

    <div>
      <div v-for="(item, index) in ofertaDescriptionData" :key="index">
        <p v-for="(text, ind) in item.text" :key="ind" :class="b('text')">
          {{ text }}
        </p>

        <div v-if="item.list">
          <ul :class="b('list')">
            <li
              v-for="(listItem, i) in item.list"
              :key="i"
              :class="b('list-item')"
            >
              {{ listItem }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ofertaDescriptionData } from '@/pages/oferta/components/description/model';
import { routerPath } from '@/router';
import { useStyle } from '@/shared/lib/style';

const { b } = useStyle('oferta-description');
</script>

<style scoped lang="scss">
$block: 'oferta-description';

.#{$block} {
  @include fontRegular15;
  line-height: 24px;

  &__text {
    margin-bottom: 10px;
  }

  &__list {
    padding-left: 16px;
    margin-bottom: 10px;
  }

  &__list-item {
    &::marker {
      color: color(primary);
    }
  }

  &__link {
    text-decoration: none;
    color: color(primary);

    @include hover {
      color: color(secondary);
    }
  }
}
</style>
