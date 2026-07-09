import { ref } from 'vue';
import type { Meta, StoryFn } from '@storybook/vue3';
import { uiAnimation } from '@/components/ui/animation/index.ts';
import { UiAnimationNames } from '@/components/ui/animation/model.ts';
import { formButton } from '@/components/form/button';

/**
 * import { uiAnimation } from '@/components/ui/animation';
 */
export default {
  title: 'Components / Ui / Animation',
  component: uiAnimation,
  tags: ['autodocs'],
  argTypes: {
    isShow: { control: 'boolean' },
    name: { control: 'select', options: Object.values(UiAnimationNames) },
  },
  args: { // default value
    isShow: false,
    name: UiAnimationNames.opacity,
  },
} satisfies Meta<typeof uiAnimation>;

const Template: StoryFn<typeof uiAnimation> = (args) => ({
  components: { uiAnimation, formButton },
  setup() {
    const isShow = ref(false);

    return { args, isShow };
  },
  template: `<div style="height: 200px">
  <formButton @click="isShow = !isShow">Toggle Content - {{ args.name }}</formButton>
  <br/>
  <br/>
  <uiAnimation v-bind="args" :is-show="isShow">
    <div>
      Lorem ipsum dolor sit amet, consectetur adipisicing elit.
      <br/>
      Consequatur dignissimos eum ex facilis fugit
      <br/>
      incidunt natus nemo rerum sint voluptates.
    </div>
  </uiAnimation>
  </div>`,
});

export const Animation = Template.bind({});

export const AnimationOpacity = Template.bind({});
AnimationOpacity.args = { name: UiAnimationNames.opacity };

export const AnimationBounce = Template.bind({});
AnimationBounce.args = { name: UiAnimationNames.bounce };

export const AnimationDown = Template.bind({});
AnimationDown.args = { name: UiAnimationNames.down };

export const AnimationRight = Template.bind({});
AnimationRight.args = { name: UiAnimationNames.right };

export const AnimationLeft = Template.bind({});
AnimationLeft.args = { name: UiAnimationNames.left };
