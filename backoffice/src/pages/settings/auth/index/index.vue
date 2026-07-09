<template>
  <blockCoverLoader :visible="isLoading" />

  <div :class="b('island')">
    <formSwitcher
      :label="$t('page.authentication.sms')"
      :value="sms?.active"
      :class="b('item')"
      @update:value="$event => onUpdateSwitch($event, sms)"
    />

    <formSwitcher
      :label="$t('page.authentication.yandex')"
      :value="yandex?.active"
      :class="b('item')"
      @update:value="$event => onUpdateSwitch($event, yandex)"
    />

    <formSwitcher
      :label="$t('page.authentication.tinkoff')"
      :value="tinkoff?.active"
      :class="b('item')"
      @update:value="$event => onUpdateSwitch($event, tinkoff)"
    />

    <!-- <div :class="b('title')">{{ $t('page.authentication.authType') }}</div>

    <div :class="b('row')">
      <formRadio
        :label="$t('page.authentication.sms')"
      />

      <formRadio
        :label="$t('page.authentication.tinkoff')"
      />
    </div> -->
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useStyle } from '@/utils/style';
import { formSwitcher } from '@/components/form/switcher';
// import { formRadio } from '@/components/form/radio';
import api from '@/api';
import { FeatureFlag } from '@/api/generated/featureToggle';
import { blockCoverLoader } from '@/components/blocks/cover-loader';

const { b } = useStyle('auth');

const sms = ref<FeatureFlag>();
const yandex = ref<FeatureFlag>();
const tinkoff = ref<FeatureFlag>();
const isLoading = ref(false);

async function onUpdateSwitch(value: boolean, flag: FeatureFlag | undefined) {
  try {
    isLoading.value = true;

    await api.featureToggle.features.save({
      ...flag,
      active: value,
    });

    fetchFeatures();
  } catch (error) {
    console.log(error);
  } finally {
    isLoading.value = false;
  }
}

async function fetchFeatures() {
  const [smsToggle, yandexToggle, tinkoffToggle] = await Promise.all([
    api.featureToggle.features.get('auth.native.enabled'),
    api.featureToggle.features.get('auth.yandex.enabled'),
    api.featureToggle.features.get('auth.tinkoff.enabled'),
  ]);

  sms.value = smsToggle.data;
  yandex.value = yandexToggle.data;
  tinkoff.value = tinkoffToggle.data;
}

onMounted(async () => {
  try {
    isLoading.value = true;

    fetchFeatures();
  } catch (error) {
    console.log(error);
  } finally {
    isLoading.value = false;
  }
});

</script>

<style scoped lang="scss">
.auth {
  &__island {
    padding: 24px;
    background-color: color('white');
    border-radius: 12px;
    box-shadow: 0px 0px 16px 0px rgba(0, 0, 0, 0.07);
  }

  &__item {
    margin-bottom: 24px;
  }

  &__title {
    margin-top: 12px;
    margin-bottom: 16px;
  }

  &__row {
    display: flex;
    gap: 40px;
  }
}
</style>
