<template>
  <div :class="b(true)">
    <p v-if="isDefaultTheme" :class="b('text')">
      Аптечная сеть «36,6» сочетает точность классической аптеки с комфортной
      территорией настоящего центра здоровья и красоты международного уровня.
    </p>
    <p v-else :class="b('text')">
      Быть здоровым – значит быть свободным и радоваться жизни вместе с теми,
      кто вам дорог. В аптеках ГОРЗДРАВ мы даем возможность экономить на цене, а
      не на здоровье и приобретать качественные лекарства и товары для здоровья
      и красоты по доступным ценам.
    </p>

    <div>
      <ul :class="b('list')">
        <li
          v-for="(paragraph, index) in getList"
          :key="index"
          :class="b('list-item')"
        >
          <p :class="b('list-item-text')" v-html="paragraph.description" />
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { computed } from 'vue';
import {
  advantages366,
  advantagesGz,
} from '@/pages/about-us/components/advantages/model';
import { useStyle } from '@/shared/lib/style';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const getList = computed(() => {
  return isDefaultTheme ? advantages366 : advantagesGz;
});

const { b } = useStyle('about-us-advantages');
</script>

<style scoped lang="scss">
$block: 'about-us-advantages';

.#{$block} {
  &__text {
    margin-bottom: 20px;
    @include fontRegH4;
  }

  &__list {
    margin: 35px 0;
    @include fontCapture(19px);

    @include small-desktop {
      @include fontRegular;
    }
  }

  &__list-item {
    margin-bottom: 10px;
  }
}

.#{$block}--theme--366 {
  margin-bottom: 20px;
  .#{$block} {
    &__list {
      padding-left: 16px;
    }

    &__list-item {
      @include fontRegular;
      line-height: 19px;
      &::marker {
        color: color(primary);
      }
    }
  }
}

.#{$block}--theme--gz {
  margin-bottom: 10px;
  .#{$block} {
    &__text {
      margin: 30px 0;
      @include fontRegH4;
    }
    &__list {
      padding-left: 16px;
    }

    &__list-item {
      @include fontRegH4;
      line-height: 15px;
      &::marker {
        color: color(primary);
      }
    }

    &__list-item-text {
      line-height: 19px;
    }
  }
}
</style>
