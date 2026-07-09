import type { Meta, StoryFn } from '@storybook/vue3';
import { uiCollapse } from '@/components/ui/collapse/index.ts';
import { UiCollapseView } from '@/components/ui/collapse/model.ts';

/**
 * import { uiCollapse } from '@/components/ui/collapse';
 */
export default {
  title: 'Components / Ui / Collapse',
  component: uiCollapse,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    view: { control: 'select', options: Object.values(UiCollapseView) },
  },
  args: { // default value
    label: 'Label',
  },
} satisfies Meta<typeof uiCollapse>;

export const Collapse: StoryFn<typeof uiCollapse> = (args) => ({
  components: { uiCollapse },
  setup() {
    return {
      args,
    };
  },
  template: `
    <uiCollapse v-bind="args">
      Lorem Ipsum - это текст-"рыба", часто используемый в печати и вэб-дизайне. Lorem Ipsum является стандартной "рыбой" для текстов на латинице с начала XVI века. В то время некий безымянный печатник создал большую коллекцию размеров и форм шрифтов, используя Lorem Ipsum для распечатки образцов.
    </uiCollapse>
  `,
});
