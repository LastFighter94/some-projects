<template>
  <!-- LIST -->
  <div v-if="!hideCreate" class="q-my-md q-mx-sm">
    <EntriesCreateButton
      text="+ Новое сообщение"
      @click="emit('createMessage')"
    />
  </div>

  <GridLoader v-if="isLoading" />
  <ErrorData v-if="!isLoading && error" no-main :error />

  <div v-if="!isLoading && !error" class="full-width grow">
    <template v-if="messages.length">
      <q-scroll-area
        style="margin-right: -16px"
        class="q-pr-md full-height relative-position"
      >
        <EntriesMessageList
          :messages="messages"
          :hide-actions="hideCreate"
          :hide-title="hideTitle"
          @answer="(recipient: string) => emit('createMessage', recipient)"
          @openMessageTasksList="(id) => emit('openMessageTasksList', id)"
        />
      </q-scroll-area>
    </template>
    <template v-else>
      <NoneEntries>Новых сообщений нет</NoneEntries>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { fetchMessages } from 'src/api/api';
import { Message } from 'src/api/messages/models';

const emit = defineEmits(['createMessage', 'openMessageTasksList']);

const props = defineProps<{
  id: { project_id: number } | { gant_id: number };
  hideCreate?: boolean;
  hideTitle?: boolean;
}>();

const isLoading = ref(true);
const error = ref<unknown | null>(null);
const messages = ref<Array<Message>>([]);

async function loadMessages() {
  if (!props.id) {
    return;
  }
  try {
    isLoading.value = true;
    const dataMessages = await fetchMessages(props.id);
    messages.value = dataMessages.messages;
  } catch (fetchError) {
    error.value = fetchError;
  } finally {
    isLoading.value = false;
  }
}

onMounted(async () => await loadMessages());
</script>

<style scoped lang="scss"></style>
