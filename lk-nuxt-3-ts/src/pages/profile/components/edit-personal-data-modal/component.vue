<template>
  <div :class="b()">
    <div :class="b('body')">
      <EditPersonalDataContent ref="editContentRef" />
    </div>

    <div :class="b('footer')">
      <NoteSubInfo
        v-if="isShowEditProfileInstructions"
        variant="grey-alert"
        text="Личные данные можно изменить через поддержку для вашей безопасности"
        :button-text="rL.text.typeToSupport"
        @emit-btn-action="writeToSupport"
      />

      <UiButton
        v-else
        :color="BtnColors.Secondary"
        :name="rL.text.save"
        @click="save"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { EditPersonalDataContent } from '~/features/edit-personal-data';
import { BtnColors } from '~/shared/ui/button/model.ts';
import { rL } from '~/shared/locale/ru.ts';
import { UiButton } from '~/shared/ui/button';
import { NoteSubInfo } from '~/features/note-sub-info';

const emit = defineEmits(['close']);

const { b } = useStyle('modal-content-subscription-stop');

const isShowEditProfileInstructions = ref<boolean>(false);

const editContentRef = ref<InstanceType<typeof EditPersonalDataContent> | null>(
  null,
);

const save = () => {
  editContentRef.value?.saveData(); // вызов дочернего метода
  isShowEditProfileInstructions.value = true;
};

const writeToSupport = () => {
  console.log('write to support');
  isShowEditProfileInstructions.value = false;
  emit('close');
};
</script>

<style scoped lang="scss">
$block: 'modal-content-subscription-stop';

.#{$block} {
  display: flex;
  flex-direction: column;
  height: 100%;

  &__body {
    flex: 1;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__footer {
    padding-top: $modalFooterTopPadding;
    padding-bottom: $modalFooterBottomPadding;
  }
}
</style>
