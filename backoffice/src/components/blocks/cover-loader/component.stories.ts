import { ref } from 'vue';
import type { Meta, StoryFn } from '@storybook/vue3';
import { blockCoverLoader } from '@/components/blocks/cover-loader/index.ts';
import { formButton } from '@/components/form/button';

/**
 * import { blockCoverLoader } from '@/components/blocks/cover-loader';
 */
export default {
  title: 'Components / Blocks / CoverLoader',
  component: blockCoverLoader,
  tags: ['autodocs'],
  argTypes: {
  },
  args: {
  },
} satisfies Meta<typeof blockCoverLoader>;

export const CoverLoader: StoryFn<typeof blockCoverLoader> = (args) => ({
  components: { blockCoverLoader, formButton },
  setup() {
    const isLoading = ref(false);
    return { args, isLoading };
  },
  template: `<div style="width: 300px; position: relative">
      <blockCoverLoader v-bind="args" :visible="isLoading" />
      <div>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquam dolor earum eum, fuga inventore ipsum molestias necessitatibus nihil officia possimus sit tenetur ullam unde veniam.
      </div>
      <br/>
      <div>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquam dolor earum eum, fuga inventore ipsum molestias necessitatibus nihil officia possimus sit tenetur ullam unde veniam.
      </div>
      <br>
  </div>
  <formButton @click="isLoading = !isLoading">Toggle Loader</formButton>
  `,
});
