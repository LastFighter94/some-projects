<template>
  <div :class="b(true)">
    <p :class="b('title')">Способы оплаты</p>
    <div :class="b('image')">
      <img :src="NotificationImage" alt="" :class="b('notification-img')" />
    </div>

    <div :class="b('blocks')">
      <ul :class="b('list')">
        <li v-for="(block, index) in paymentTypesBlocks" :key="index">
          <NuxtLink :to="block.part" :class="b('list-item')">
            {{ block.name }}
          </NuxtLink>
        </li>
      </ul>
    </div>

    <p>
      Возможные способы оплаты меняются в зависимости от вашего адреса, а также
      способа и времени доставки. Увидеть все доступные способы оплаты и выбрать
      самый удобный вы можете при оформлении заказа.
    </p>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { onMounted } from 'vue';
import { paymentTypesBlocks } from '@/pages/payment-types/components/introduction/model';
import NotificationImage from '@/public/payment-types/notification.jpg';
import { useStyle } from '@/shared/lib/style';

const router = useRouter();

router.options.scrollBehavior = (to) => {
  if (to.hash) {
    return {
      el: to.hash,
      behavior: 'smooth',
      top: 160,
    };
  }
  return { top: 0 };
};

onMounted(() => {
  window.scrollTo({
    behavior: 'smooth',
    top: 0,
  });
});

const { b } = useStyle('payment-types-intro');
</script>

<style scoped lang="scss">
$block: 'payment-types-intro';

.#{$block} {
  margin-bottom: 20px;
  @include fontCapture();

  @include small-desktop {
    @include fontRegular;
    margin-bottom: 25px;
  }

  &__title {
    @include fontH2;
    margin-bottom: 20px;
  }

  &__image {
    margin-bottom: 20px;
  }

  &__notification-img {
    max-width: 624px;
    width: 100%;
    min-height: 60px;
  }

  &__list {
    margin-bottom: 10px;
    padding-left: 16px;
    color: color(primary);
    display: flex;
    flex-direction: column;
  }

  &__list-item {
    text-decoration: none;
    color: color(primary);
    @include hover {
      color: color(secondary);
    }
  }
}

.#{$block}--theme--366 {
  @include small-desktop {
  }

  .#{$block} {
  }
}

.#{$block}--theme--366 {
  .#{$block} {
  }
}
</style>
