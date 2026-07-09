import { ref } from 'vue';
import type { Meta, StoryFn } from '@storybook/vue3';
import { blockLoader } from '@/components/blocks/loader/index.ts';
import { formButton } from '@/components/form/button';
import { BlockLoaderStatuses } from '@/components/blocks/loader/model.ts';

/**
 * import { blockLoader } from '@/components/blocks/loader';
 */
export default {
  title: 'Components / Blocks / Loader',
  component: blockLoader,
  tags: ['autodocs'],
  argTypes: {
    loadingText: { control: 'text' },
    successText: { control: 'text' },
  },
  args: {
    loadingText: 'Загрузка...',
    successText: 'Готово',
  },
} satisfies Meta<typeof blockLoader>;

export const Loader: StoryFn<typeof blockLoader> = (args) => ({
  components: { blockLoader, formButton },
  setup() {
    const loaderStatus = ref<BlockLoaderStatuses>(BlockLoaderStatuses.default);

    function startLoading() {
      loaderStatus.value = BlockLoaderStatuses.loading;

      setTimeout(() => {
        loaderStatus.value = BlockLoaderStatuses.success;
      }, 0);
    }

    function onSuccess() {
      setTimeout(() => {
        loaderStatus.value = BlockLoaderStatuses.default;
      }, 1500);
    }

    return { args, loaderStatus, startLoading, onSuccess };
  },
  template: `<div style="width: 300px">
    <blockLoader
      v-bind="args"
      :status="loaderStatus"
      @success="onSuccess"
    >
      <div>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquam dolor earum eum, fuga inventore ipsum molestias necessitatibus nihil officia possimus sit tenetur ullam unde veniam.
      </div>
      <br/>
      <formButton @click="startLoading">Start Loader</formButton>
    </blockLoader>
  </div>`,
});
