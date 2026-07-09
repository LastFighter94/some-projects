import type { Meta, StoryFn } from '@storybook/vue3';
import UiCustomChip from './component.vue';

export default {
  title: 'Shared/Ui/CustomChip',
  component: UiCustomChip,
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: 'text',
      description: 'Текст',
    },
    iconName: {
      control: 'text',
      description: 'Название иконки',
    },
    variant: {
      control: 'text',
      description: 'Стиль',
    },
    link: {
      control: 'object',
      description: 'Ссылка (строка или Router Object)',
    },
    iconWidth: {
      control: 'text',
      description: 'Ширина иконки',
    },
    iconHeight: {
      control: 'text',
      description: 'Высота иконки',
    },
  },
} satisfies Meta<typeof UiCustomChip>;

const Template: StoryFn<typeof UiCustomChip> = (args) => ({
  components: { UiCustomChip },
  setup() {
    return { args };
  },
  template: `
    <UiCustomChip v-bind="args" />`,
});

export const Default = Template.bind({});
Default.args = {
  text: '10 000',
};

export const WithIcon = Template.bind({});
WithIcon.args = {
  text: 'Джин',
  iconName: 'search',
  variant: 'primary',
};

export const WithLink = Template.bind({});
WithLink.args = {
  text: 'Джин',
  iconName: 'search',
  variant: 'primary',
  link: 'https://www.google.com/search',
};
export const SearchChip = Template.bind({});
SearchChip.args = {
  text: 'Джин',
  iconName: 'search',
  variant: 'primary',
  link: 'https://www.google.com/search',
  iconWidth: '16',
  iconHeight: '16',
};
