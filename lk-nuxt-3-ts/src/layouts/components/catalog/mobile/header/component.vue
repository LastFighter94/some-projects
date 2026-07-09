<template>
  <div :class="b()">
    <SvgIcon v-if="imgView === 'logoImg'" :name="'svgLogo'" />

    <SvgIcon
      v-else
      :class="b('notification-icon')"
      :name="'svgArrowLeft'"
      :width="'20px'"
      :height="'20px'"
      @click="router.back()"
    />

    <div :class="b('notification-icon')">
      <SvgIcon :name="'svgNotification'" :width="'20px'" :height="'20px'" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';
import { ref, watch } from 'vue';
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';
import { routerName } from '~/router/model.ts';

const { b } = useStyle('catalog-mobile-layout-header');

const route = useRoute();
const router = useRouter();
const imgView = ref<'logoImg' | 'backIcon'>('logoImg');

watch(
  route,
  (value) => {
    if (value.name !== routerName.HOME && value.name !== routerName.CATALOG) {
      imgView.value = 'backIcon';
    } else {
      imgView.value = 'logoImg';
    }
  },
  { deep: true, immediate: true },
);
</script>

<style scoped lang="scss">
$block: 'catalog-mobile-layout-header';

.#{$block} {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 16px;

  &__notification-icon {
    background-color: color('white');
    box-shadow:
      0 8px 12px -2px rgba(31, 31, 31, 0.05),
      0 2px 12px -4px rgba(0, 0, 0, 0.05);
    border-radius: 50%;
    height: 44px;
    width: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0; // чтобы не уменьшался при flex
    overflow: hidden; // чтобы svg не торчал
  }
}
</style>
