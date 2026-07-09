<template>
  <div v-for="(acts, date) in groupActsByDate(currentSubscription)" :key="date">
    <span :class="b('acts-date')">
      {{ date }}
    </span>

    <div :class="b('acts-group')">
      <div v-for="act in acts" :key="act.id" :class="b('acts-item')">
        <div :class="b('acts-item-left')">
          <SvgIcon :name="'svgDocumentsMenuItem'" />
          <div>
            <span :class="b('acts-title')">
              {{ actB2CnameByType(act.actType) }}
            </span>
            <br />
            <span :class="b('acts-number')"> № {{ act.id }} </span>
          </div>
        </div>

        <div :class="b('act-btn-wrapper')">
          <UiButton
            v-if="act.clientSignature"
            :color="BtnColors.Primary"
            :name="'Подписать акт'"
            @click="goAct(act, currentSubscription)"
          />

          <SvgIcon v-else :name="'svgArrowRight'" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { groupActsByDate } from '~/pages/my-rent/modal-content/subscription-info/components/group-acts-by-date.ts';
import { BtnColors } from '~/shared/ui/button/model.ts';
import { actB2CnameByType } from '~/shared/lib/glob-functions.ts';
import { UiButton } from '~/shared/ui/button';
import { SvgIcon } from '~/shared/ui/svg';
import { type Act, type Subscription } from '~/entities/subscription/model';
import { usePrintStore } from '~/entities/stores/printStore/store.ts';
import { useGlobalStore } from '~/entities/stores/globStore/store.ts';
import { routerName } from '~/router/model.ts';

defineProps<{
  currentSubscription: Subscription;
}>();

const router = useRouter();

const printStore = usePrintStore();
const globalStore = useGlobalStore();

const { b } = useStyle('modal-content-subscription-info-acts-info');

async function goAct(act: Act, subscription: Subscription) {
  printStore.setData({
    subscription,
    act,
    client: globalStore.getClient,
  });

  await router.push({
    name: routerName.PRINT,
  });
}
</script>

<style scoped lang="scss">
$block: 'modal-content-subscription-info-acts-info';

.#{$block} {
  &__acts-date {
    font-size: 16px;
    font-weight: 600;
    text-align: center;
    width: 100%;
    margin: 12px 0 16px 0;
    display: block;
  }

  &__acts-group {
    background: white;
    border-radius: 20px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__acts-item {
    display: flex;
    justify-content: space-between;
    padding: 12px;
    gap: 8px;
    flex-wrap: wrap;
    align-items: start;
    flex-direction: column;
    border: 1px solid color('bg-neutral-subtle');
    border-radius: 16px;

    @include tablet {
      flex-direction: row;
      align-items: center;
    }

    @include hover {
      background-color: color('bg-base');
    }
  }

  &__acts-item-left {
    display: flex;
    gap: 8px;
    align-items: center;
  }

  &__acts-title {
    font-size: 16px;
    font-weight: 600;
  }

  &__acts-number {
    font-size: 14px;
    color: #777;
  }

  &__acts-empty {
    text-align: center;
    font-size: 16px;
  }

  &__act-btn-wrapper {
    width: 100%;
    display: flex;
    justify-content: end;

    @include tablet {
      width: 199px;
    }

    @include hover {
      cursor: pointer;
    }
  }
}
</style>
