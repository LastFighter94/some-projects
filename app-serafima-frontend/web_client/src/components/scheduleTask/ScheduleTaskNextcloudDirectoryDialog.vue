<template>
  <q-dialog
    :model-value="active"
    class="schedule-task-edit-form-dialog"
    @update:model-value="handleUpdateActive"
  >
    <q-card>
      <q-card-section>
        <div class="text-h6">Каталог для документов</div>
      </q-card-section>
      <q-card-section>
        <ser-input v-model="search" placeholder="Поиск" />
      </q-card-section>
      <q-list v-if="isDirectoriesExist">
        <template v-for="(list, key) in computedDirectories" :key="key">
          <q-item
            v-for="(item, index) in list"
            :key="item"
            :inset-level="index === 0 ? 0 : 1"
            clickable
            v-ripple
            @click="() => handleSelectDirectory(item)"
          >
            <q-item-section avatar>
              <q-icon
                :name="index === 0 ? 'folder' : 'subdirectory_arrow_right'"
                :color="index === 0 ? 'accent' : 'tertiary'"
                class="material-icons-outlined cursor-pointer"
              />
            </q-item-section>
            <q-item-section>{{ item }}</q-item-section>
          </q-item>
          <q-separator />
        </template>
      </q-list>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

import { INextcloudDirectories } from 'src/api/nextcloud/models';

const props = withDefaults(
  defineProps<{
    modelValue: string | null;
    active?: boolean;
    directories?: INextcloudDirectories;
  }>(),
  {
    modelValue: '',
    active: false,
  },
);

const emit = defineEmits(['update:modelValue', 'update:active']);

const search = ref('');

const computedDirectories = computed(() => {
  if (search.value === '') {
    return props.directories;
  }

  if (!props.directories) {
    return {};
  }

  const result: INextcloudDirectories = {};

  Object.keys(props.directories).forEach((key) => {
    const folder = props.directories ? props.directories[key] : [];
    const childrenExist = folder.some((folderName) => {
      const folderNameLowercase = folderName.toLowerCase();
      const searchLowercase = search.value.toLowerCase();

      return folderNameLowercase.includes(searchLowercase);
    });

    if (childrenExist) {
      result[key] = [...folder];
    }
  });

  return result;
});

const isDirectoriesExist = computed(() => {
  if (!computedDirectories.value) {
    return false;
  }

  if (Object.keys(computedDirectories.value).length === 0) {
    return false;
  }

  return true;
});

const handleUpdateActive = (value: boolean) => {
  emit('update:active', value);
};

const handleSelectDirectory = (value: string) => {
  emit('update:modelValue', value);

  handleUpdateActive(false);
};
</script>
