<template>
  <div :class="b()">
    <ActInfoDesktop
      class="no-print"
      :title="document?.title ?? ''"
      @step-handler="stepHandler"
      @print="print"
      @sign-act-method="signActMethod"
    />

    <div :class="b('act-info-wrapper')">
      <div v-if="propsCurrent" :class="b('act-info')">
        <header>
          <h1>
            {{ actB2CnameByType(printStore.act?.actType ?? 1) }} №
            {{ printStore.act?.id }}
          </h1>
        </header>

        <component
          :is="document.component"
          v-if="document"
          v-bind="propsCurrent"
        >
          <template #clientData>
            <ActClientData
              :client="propsCurrent.client"
              :subscription="propsCurrent.subscription"
            />
          </template>
        </component>

        <ActSigns
          v-if="showNewSignComputed && printStore.act"
          :act="printStore.act"
        />
      </div>
    </div>

    <ActInfoMobile
      class="no-print"
      @step-handler="stepHandler"
      @print="print"
      @sign-act-method="signActMethod"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { usePrintStore } from '~/entities/stores/printStore/store.ts';
import { actB2CnameByType, getFullName } from '~/shared/lib/glob-functions.ts';
import type { UserInfo } from '~/entities/user/model';
import { rL } from '~/shared/locale/ru.ts';
import { ActInfoDesktop } from '~/pages/print/components/act-info/desktop';
import { ActInfoMobile } from '~/pages/print/components/act-info/mobile';
import { ActPropertyReceipt } from '~/pages/print/components/acts/property-receipt';
import { ActPropertyReturn } from '~/pages/print/components/acts/property-return';
import { ActSigns } from '~/pages/print/components/acts/sub-components/signs';
import { ActClientData } from '~/pages/print/components/acts/sub-components/client-data';
import { ActExchangeForm } from '~/pages/print/components/acts/exchange-form';
import { ActUnilateralReturn } from '~/pages/print/components/acts/unilateral-return';
import { ActPropertyKeep } from '~/pages/print/components/acts/property-keep';
import { ActPropertyRedeemed } from '~/pages/print/components/acts/property-redeemed';

const { b } = useStyle('print-page');
const printStore = usePrintStore();
const router = useRouter();

const stepHandler = () => {
  router.back();
};

const print = () => {
  window.print();
};

const signActMethod = () => {
  console.log('signActMethod');
};

const { subscription } = printStore;
const { client } = printStore;

const propsCurrent = computed(() => {
  if (!subscription || !client || !printStore.act) {
    return undefined;
  }

  return {
    subscription,
    client: {
      lastName: client.lastName,
      firstName: client.firstName,
      patronymic: client.patronymic,
      phone: client.phone,
      ...subscription.client,
    },
    act: printStore.act,

    // city: printStore.contract?.city,
    // contract: printStore.contract ?? undefined,
    // partner: printStore.company ?? undefined,
    // todo - вообще непонятно что здесь за логика, какой контракт? в реальном LK всегда null летит в contract и company в B2C - а остальные акты вообще не трогали
  };
});

// ===== computed =====
const showNewSignComputed = computed(
  () =>
    printStore.act?.signedDate ||
    printStore.act?.managerSignature ||
    printStore.act?.clientSignedDate ||
    printStore.act?.clientSignature,
);

// Выбираем документ и компонент
const document = computed<
  | { component: typeof ActPropertyReceipt; title: string; type: number }
  | undefined
>(() => {
  const { act } = printStore;
  if (!act) return undefined;

  let actType: number | undefined;

  switch (act.actType) {
    case 2:
      actType = act.oneSided ? 4 : 2;
      break;
    case 4:
      actType = 6;
      break;
    case 5:
      actType = 7;
      break;
    case 6:
    case 7:
      actType = 8;
      break;
    case 8:
      actType = 9;
      break;
    default:
      actType = act.actType;
  }

  const acts = [
    { component: ActPropertyReceipt, title: rL.act.receipt, type: 1 },
    { component: ActPropertyReturn, title: rL.act.return, type: 2 },
    { component: ActExchangeForm, title: rL.act.exchange, type: 3 },
    { component: ActUnilateralReturn, title: rL.act.unilateral, type: 4 },
    // { component: 'act-completed-work', title: rL.act.work, type: 8 },
    { component: ActPropertyKeep, title: rL.act.keep, type: 6 },
    {
      component: ActPropertyKeep,
      title: rL.act.returnFromKeep,
      type: 7,
    },
    { component: ActPropertyRedeemed, title: rL.act.redeemed, type: 9 },
  ];

  return acts.find((item) => item.type === actType);
});

// Формируем head
const headName = computed((): string => {
  const fullName = getFullName(client as UserInfo);
  const id = subscription?.id ?? 0;

  return id
    ? `${id} - ${fullName} - ${document.value?.title.toLowerCase()}`
    : 'ERP/CRM';
});

useHead({
  title: headName,
});
</script>

<style scoped lang="scss">
$block: 'print-page';

@media print {
  .no-print {
    display: none !important;
  }
}

.#{$block} {
  display: flex;
  justify-content: space-between;
  background-color: color('bg-base');

  &__act-info-wrapper {
    width: 100%;
    display: flex;
    justify-content: center;

    @include tablet {
      margin-top: 50px;
    }

    @include desktop {
      padding-left: 300px;
    }
  }

  &__act-info {
    background-color: color('white');
    padding: 40px;
    max-width: 870px;
    margin-bottom: 40px;

    @include tablet {
      background-color: color('white');
    }
  }
}
</style>

<style lang="scss">
// табличка актов
table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  margin-bottom: 8px;
}

td {
  padding: 4px 8px;
}

tr td:first-child {
  border-left: 2px solid color('bg-neutral-muted');
}

tr td {
  border-left: 2px solid color('bg-neutral-muted');
}

tr td:last-child {
  border-right: 2px solid color('bg-neutral-muted');
}

.colored-act-row,
.top-act-row td {
  background: color('bg-neutral-muted');
  border: none;
}

.top-act-row td {
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
}

.last-act-row td {
  background-color: color('white');
  border-bottom-left-radius: 10px;
  border-bottom-right-radius: 10px;
  border-bottom: 2px solid color('bg-neutral-muted');
}

.description-row {
  height: 40px;
}
</style>
