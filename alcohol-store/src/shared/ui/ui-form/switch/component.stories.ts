import type { Meta, StoryFn } from '@storybook/vue3';
import Switch from './component.vue';

export default {
  title: 'UI / Form / Switch',
  component: Switch,
  tags: ['autodocs'],
  argTypes: {
    toggle: {
      control: 'boolean',
      description: 'Initial toggle state',
    },
    disabled: {
      control: 'boolean',
      description: 'Disable toggle switch',
    },
    label: {
      control: 'text',
      description: 'Label text next to toggle',
    },
  },
  args: {
    toggle: false,
    disabled: false,
    label: 'Label',
  },
} satisfies Meta<typeof Switch>;

const Template: StoryFn<typeof Switch> = (args) => ({
  components: { Switch },
  setup() {
    return { args };
  },
  template: `<Switch v-bind="args" @changeToggle="args.toggle = $event" />`,
});

export const Default = Template;

export const Disabled = Template.bind({});
Disabled.args = {
  disabled: true,
};

export const Active = Template.bind({});
Active.args = {
  toggle: true,
};
