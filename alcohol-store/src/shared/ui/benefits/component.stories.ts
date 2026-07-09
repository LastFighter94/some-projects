import type { Meta, StoryFn } from '@storybook/vue3';
import UiBenefits from './component.vue';
import SvgPartnerBenefitDoc from '~/shared/ui/svg/etc/SvgPartnerBenefitDoc.vue';
import SvgPartnerBenefitMembers from '~/shared/ui/svg/etc/SvgPartnerBenefitMembers.vue';
import SvgPartnerBenefitGuard from '~/shared/ui/svg/etc/SvgPartnerBenefitGuard.vue';
import SvgPartnerBenefitAlcohol from '~/shared/ui/svg/etc/SvgPartnerBenefitAlcohol.vue';

export default {
  title: 'Shared / Ui / Benefits',
  component: UiBenefits,
  tags: ['autodocs'],
} satisfies Meta<typeof UiBenefits>;

const Template: StoryFn<typeof UiBenefits> = (args) => ({
  components: { UiBenefits },
  setup() {
    return { args };
  },
  template: `
    <UiBenefits v-bind="args" />`,
});

export const Default = Template.bind({});
Default.args = {
  list: [
    {
      svgComponent: SvgPartnerBenefitDoc,
      title: 'Гибкие условия сотрудничества',
      text: 'Индивидуальные предложения и условия для каждой категории партнёров',
    },
    {
      svgComponent: SvgPartnerBenefitMembers,
      title: 'Гибкие условия сотрудничества',
      text: 'Индивидуальные предложения и условия для каждой категории партнёров',
    },
    {
      svgComponent: SvgPartnerBenefitGuard,
      title: 'Гибкие условия сотрудничества',
      text: 'Индивидуальные предложения и условия для каждой категории партнёров',
    },
    {
      svgComponent: SvgPartnerBenefitAlcohol,
      title: 'Гибкие условия сотрудничества',
      text: 'Индивидуальные предложения и условия для каждой категории партнёров',
    },
  ],
};
