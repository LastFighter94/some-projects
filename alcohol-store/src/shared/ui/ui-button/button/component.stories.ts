import type { Meta, StoryFn } from '@storybook/vue3';
import UiButton from './component.vue';
import { BtnColors, BtnSizes } from './model.ts';
import { SvgIcons } from '~/shared/ui/svg/model.ts';

export default {
  title: 'UI / Button / UIButton',
  component: UiButton,
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: 'text',
    },
    size: { control: 'select', options: Object.values(BtnSizes) },
    color: { control: 'select', options: Object.values(BtnColors) },
    disabled: {
      control: { type: 'boolean' },
      description: 'Disable the button',
    },
    icon: {
      control: 'select',
      options: Object.keys(SvgIcons),
      description: 'add svg icon',
    },
  },
  args: {
    name: 'Button',
    size: BtnSizes.Large,
    color: BtnColors.AmethystPurple,
    disabled: false,
  },
} satisfies Meta<typeof UiButton>;

const Template: StoryFn<typeof UiButton> = (args) => ({
  components: { UiButton },
  setup() {
    return {
      args,
    };
  },
  template: '<UiButton v-bind="args" />',
});

export const Default = Template;

export const AmethystPurple = Template.bind({});
AmethystPurple.args = {
  name: 'AmethystPurple',
};

export const GhostLavender = Template.bind({});
GhostLavender.args = {
  name: 'GhostLavender',
  color: BtnColors.GhostLavender,
};

export const AmethystPurpleWithIcon = Template.bind({});
AmethystPurpleWithIcon.args = { name: 'Star icon', icon: 'star20' };

export const GhostLavenderWithIcon = Template.bind({});
GhostLavenderWithIcon.args = {
  name: 'Star icon',
  icon: 'star20',
  color: BtnColors.GhostLavender,
};

export const IsLoading = Template.bind({});
IsLoading.args = {
  isLoading: true,
};
export const IsLoadingGhost = Template.bind({});
IsLoadingGhost.args = {
  isLoading: true,
  color: BtnColors.GhostLavender,
};
