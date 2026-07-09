<template>
  <div v-if="hasAnySignature" :class="b()">
    <div :class="b('header')">Подписи сторон</div>

    <!-- Менеджер -->
    <div v-if="act.managerSignature" :class="b('block')">
      <div :class="b('inn')">
        {{ globalStore.getCatalog?.org.name }}<br />
        ИНН {{ globalStore.getCatalog?.org.inn }}<br />
      </div>

      <div>
        <div :class="b('confirmation')">
          Хэш операции: {{ act.managerSignature }}
        </div>
      </div>

      <div :class="b('status')">
        <SvgIcon name="svgShield" />
        <div :class="b('status-text')">Подписано</div>
      </div>
    </div>

    <!-- Клиент -->
    <div v-if="act.clientSignature" :class="b('block')">
      <div :class="b('inn')">
        {{ fullName }}<br />
        т.: {{ client?.phone }}
      </div>

      <div>
        <div :class="b('confirmation')">
          Код подтверждения: {{ act.clientSignature }}
        </div>
      </div>

      <div :class="b('status')">
        <SvgIcon name="svgShield" />
        <div :class="b('status-text')">Подписано</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { useGlobalStore } from '~/entities/stores/globStore/store.ts';
import { SvgIcon } from '~/shared/ui/svg';

interface Act {
  managerSignature?: string;
  clientSignature?: string;
}

const props = defineProps<{
  act: Act;
}>();

const globalStore = useGlobalStore();
const client = globalStore.getClient;

const { b } = useStyle('signatures');

const hasAnySignature = computed(() => {
  return !!props.act?.managerSignature || !!props.act?.clientSignature;
});

const fullName = computed(() => {
  if (!client?.firstName) return '...';
  return `${client.lastName} ${client.firstName} ${client.patronymic ?? ''}`;
});
</script>

<style scoped lang="scss">
$block: 'signatures';

.#{$block} {
  margin-top: 20px;
  font-size: 12px;

  @include tablet {
    font-size: 16px;
  }

  &__header {
    color: color('bg-interactive-secondary');
    text-align: center;
  }

  &__block {
    color: color('bg-interactive-secondary');
    border: 2px solid color('bg-interactive-default');
    border-radius: 12px;
    margin: 0 auto 10px;
    display: flex;
    text-align: center;

    @include tablet {
      padding: 10px;
    }

    > div {
      width: 33%;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }

  &__inn {
    font-size: 10px;

    @include tablet {
      font-size: 14px;
    }
  }

  &__confirmation {
    word-break: break-all;
  }

  &__status {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  &__status-text {
    font-weight: bold;
  }
}
</style>
