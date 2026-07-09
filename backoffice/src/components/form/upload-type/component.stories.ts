import type { Meta, StoryFn } from '@storybook/vue3';
import { ref } from 'vue';
import { formUploadType } from '@/components/form/upload-type/index.ts';
import { FormUploadTypeGroupsItem } from '@/components/form/upload-type/model';
import { translate } from '@/utils/i18n';
import { MultimediaGroup } from '@/composables/multimedia/model.ts';
import { formButton } from '@/components/form/button';

/**
 * import { formUploadType } from '@/components/form/upload-file';
 */
export default {
  title: 'Components / Form / UploadType',
  component: formUploadType,
  tags: ['autodocs'],
  args: {
  },
} satisfies Meta<typeof formUploadType>;

export const UploadType: StoryFn<typeof formUploadType> = (args) => ({
  components: { formUploadType, formButton },
  setup() {
    const isOpen = ref(false);

    const groups:FormUploadTypeGroupsItem[] = [
      {
        label: translate('ui.upload-type.image'),
        value: MultimediaGroup.catalogImage,
      },
      {
        label: translate('ui.upload-type.video'),
        value: MultimediaGroup.productVideo,
      },
    ];

    return { args, isOpen, groups };
  },
  template: `
  <div>
    <formButton @click="isOpen = !isOpen">Open upload type</formButton>

    <formUploadType 
      v-if="isOpen"
      v-model:visible="isOpen"
      :groups="groups"
      v-bind="args"
    />
  </div>`,
});
