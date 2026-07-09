<template>
  <catalogTemplatePageItem
    :is-create-page="!isEdit"
    @save="onSave"
    @cancel="cancelClicked"
  >
    <formInput
      v-model:value="form.code"
      :class="b('input')"
      tooltip-text="1"
      :label="$t('page.barcodes-item.code')"
    />

    <formSelect
      v-model:value="form.id"
      tooltip-text="1"
      :label="$t('page.barcodes-item.id')"
      :placeholder="$t('page.barcodes-item.selectPlaceholder')"
      :searchable="false"
      :class="b('input')"
    />

    <formInput
      v-if="form.id"
      v-model:value="form.name"
      :class="b('input')"
      tooltip-text="1"
      :label="$t('page.barcodes-item.name')"
    />
  </catalogTemplatePageItem>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { catalogTemplatePageItem } from '@/components/templates/template-page-item';
import { CREATE_MODE } from '@/router/model.ts';
import { formInput } from '@/components/form/input';
import { formSelect } from '@/components/form/select';
import { useStyle } from '@/utils/style.ts';

const { b } = useStyle('release-form-item');

const route = useRoute();
const router = useRouter();

const form = ref({
  code: '',
  id: '',
  name: '',
});

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

function cancelClicked() {
  router.back();
}

function onSave() {
  // eslint-disable-next-line
  console.log('save');
}
</script>

<style scoped lang="scss">
.release-form-item {
  &__input {
    margin-bottom: 24px;
    max-width: 640px;
  }
}
</style>
