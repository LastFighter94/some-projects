<template>
  <div :class="b()">
    <div v-if="pageTitle" :class="b('title')">
      {{ pageTitle }}
    </div>
    <div v-else :class="b('time')">
      {{ currentDateText }}
    </div>

    <div v-if="userStore.isAuthorized" :class="b('user')">
      <img :class="b('avatar')" src="/images/avatar-1.png" alt="User 1" />
      <div>
        <div :class="b('fullname')">
          {{ userFio }}
        </div>
        <div :class="b('position')">
          {{ userRole }}
        </div>
      </div>
      <formButton :class="b('icon')" :view="FormButtonViews.clean">
        <uiIcon name="chevron-down" :size="16" />
      </formButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useStyle } from '@/utils/style.ts';
import { formButton } from '@/components/form/button';
import { uiIcon } from '@/components/ui/icon';
import { FormButtonViews } from '@/components/form/button/model.ts';
import { formatDate } from '@/helpers/date.ts';
import { translate } from '@/utils/i18n.ts';
import { useUserStore } from '@/store/user.ts';

const { b } = useStyle('user-panel');

const route = useRoute();
const userStore = useUserStore();

const currentDate = ref(new Date());

const currentDateText = computed(() => {
  return formatDate(currentDate.value, translate('layout.timeFormat'));
});

const pageTitle = computed(() => {
  if (!route.meta.title) {
    return '';
  }

  if (typeof route.meta.title === 'function') {
    return route.meta.title(route);
  }

  return route.meta.title || '';
});

const userFio = computed(() => {
  const fio = [];

  if (userStore.user?.firstName) {
    fio.push(userStore.user?.firstName);
  }

  if (userStore.user?.lastName) {
    fio.push(userStore.user?.lastName);
  }

  return fio.join(' ');
});

const userRole = computed(() => {
  const roles = userStore.user?.roles?.map((role) => role.comment) || [];

  return roles[0] || '';
});

watch(pageTitle, () => {
  updatePageTitle();
});

// let interval = 0;

onMounted(() => {
  // interval = window.setInterval(() => {
  //   currentDate.value = new Date();
  // }, 15000);

  updatePageTitle();
});

// onBeforeUnmount(() => {
//   window.clearInterval(interval);
// });

function updatePageTitle() {
  document.title = pageTitle.value || 'Flex sale platform';
}
</script>

<style scoped lang="scss">
$block: 'user-panel';

.#{$block} {
  background-color: color('white');
  box-shadow: 0 0 16px 0  color('black', 0.07);
  border-radius: 8px;
  display: flex;
  padding: 12px 16px;
  align-items: center;

  &__time {
    @include font12;

    flex: 1;
    color: color(primary-blue, 0.7);
  }

  &__title {
    @include fontBold14;

    flex: 1;
    text-transform: uppercase;
  }

  &__user {
    display: grid;
    grid-template-columns: 36px minmax(186px, 1fr) 16px;
    grid-column-gap: 16px;
    align-items: center;

    @include hover {
      cursor: pointer;

      .#{$block} {
        &__fullname {
          color: color('tertiary-pressed');
        }
      }
    }
  }

  &__avatar {
    width: 36px;
    height: 36px;
    display: block;
    position: relative;
    top: 1px;
  }

  &__fullname {
    @include fontSemi16;
  }

  &__position {
    @include font12;

    white-space: nowrap;
    color: color(secondary-gray-4);
    line-height: 12px;
  }

  &__icon {
    color: color(primary-black);
  }
}
</style>
