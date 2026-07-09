<template>
  <modalDialog
    max-width="832px"
    :title="$t('page.courier-companies-item.legalEntity')"
    v-model:visible="localVisible"
    :loader-status="loaderStatus"
    @update:visible="emitVisibleDialog"
  >
    <div :class="b('columns', { first: true })">
      <div :class="b('column')">
        <formSelect
          :label="$t('page.courier-companies-item.legalEntity')"
        />
      </div>
      <div :class="b('column', { end: true })">
        <formSwitcher
          :label="$t('page.courier-companies-item.activity')"
          :class="b('switcher')"
          :value="true"
        />
      </div>
    </div>

    <div :class="b('columns', { half: true })">
      <div :class="b('column')">
        <formInput
          :label="$t('page.courier-companies-item.loginLabel')"
          :placeholder="$t('page.courier-companies-item.loginPlaceholder')"
        />
      </div>
      <div :class="b('column')">
        <formInput
          :label="$t('page.courier-companies-item.password')"
          :type="FormInputTypes.password"
          placeholder=""
        />
      </div>
    </div>

    <formInput
      :label="$t('page.courier-companies-item.apiKey')"
      :placeholder="$t('page.courier-companies-item.enterPlaceholder')"
      :class="b('item')"
    />

    <formSelect
      :label="$t('page.courier-companies-item.city')"
      :class="b('item')"
    />

    <formSelect
      :label="$t('page.courier-companies-item.radius')"
      tooltip-text="1"
      :class="b('radius')"
    />

    <div :class="b('footer')">
      <formButton
        :view="FormButtonViews.secondary"
      >Отменить</formButton>
      <formButton
        disabled
      >Сохранить</formButton>
    </div>
  </modalDialog>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { AddLegalEntityEvents } from './model';
import { BlockLoaderStatuses } from '@/components/blocks/loader/model.ts';
import { formSelect } from '@/components/form/select';
import { formSwitcher } from '@/components/form/switcher';
import { formInput } from '@/components/form/input';
import { formButton } from '@/components/form/button';
import { FormButtonViews } from '@/components/form/button/model';
import { FormInputTypes } from '@/components/form/input/model';
import { modalDialog } from '@/components/modal/dialog';
import { useStyle } from '@/utils/style.ts';

const emit = defineEmits(Object.values(AddLegalEntityEvents));

const { b } = useStyle('add-legal-entity-form');

const props = defineProps({
  /**
     * v-model:visible
     */
  visible: {
    type: Boolean,
    default: false,
  },
});

const localVisible = ref(props.visible);
const loaderStatus = ref<BlockLoaderStatuses>(BlockLoaderStatuses.default);

function emitVisibleDialog(value: boolean) {
  emit(AddLegalEntityEvents.updateVisible, value);
}
</script>

<style scoped lang="scss">
.add-legal-entity-form {
  &__columns {
    display: grid;
    margin-bottom: 32px;

    &--half {
      grid-template-columns: 1fr 1fr;
      gap: 24px;
    }

    &--first {
      grid-template-columns: 540px auto;
      align-items: center;
    }
  }

  &__column {
    &--end {
      display: flex;
      justify-content: flex-end;
    }
  }

  &__item {
    margin-bottom: 32px;
  }

  &__radius {
    width: 350px;
    margin-bottom: 32px;
  }

  &__footer {
    display: flex;
    gap: 16px;
    justify-content: flex-end;
  }
}
</style>
