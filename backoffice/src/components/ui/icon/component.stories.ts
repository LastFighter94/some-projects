import type { Meta, StoryFn } from '@storybook/vue3';
import { uiIcon } from '@/components/ui/icon/index.ts';

// @ts-ignore
const outlineIcons = import.meta.glob('@/assets/icons/outline/*.svg');
// @ts-ignore
const solidIcons = import.meta.glob('@/assets/icons/solid/*.svg');

const listIcons = Object.keys(outlineIcons).map((path) => path.replace('/src/assets/icons/outline/', '').replace('.svg', ''));
const solidListIcons = Object.keys(solidIcons).map((path) => path.replace('/src/assets/icons/solid/', '').replace('.svg', ''));

export default {
  title: 'Components / Ui / Icon',
  component: uiIcon,
  tags: ['autodocs'],
  argTypes: {
    name: { control: 'string' },
  },
  args: { // default value
    name: 'bell',
  },
} satisfies Meta<typeof uiIcon>;

export const AllIcons: StoryFn<typeof uiIcon> = (args) => ({
  components: { uiIcon },
  setup() {
    return { args, listIcons, solidListIcons };
  },
  template: `<div>
    <h1>Outline</h1>
    <div style="display: grid; grid-template-columns: repeat(5, 1fr); grid-gap: 16px; color: white;">
      <div
        v-for="icon in listIcons"
        :key="icon"
        style="border: 1px solid #bfbfbf;
      border-radius: 6px;
      color: black;
      padding: 10px;
      text-align: center;
      align-items: center;
      display: flex;
      flex-direction: column;"
      >
        <ui-icon :name="icon" :size="30" />
        <br/>
        <div style="color: black">
          {{ icon }}
        </div>
      </div>
    </div>


    <br/>
    <br/>
    <br/>

    <h1>Solid</h1>
    <div style="display: grid; grid-template-columns: repeat(5, 1fr); grid-gap: 16px; color: white;">
      <div
        v-for="icon in solidListIcons"
        :key="icon"
        style="border: 1px solid #bfbfbf;
      border-radius: 6px;
      color: black;
      padding: 10px;
      text-align: center;
      align-items: center;
      display: flex;
      flex-direction: column;"
      >
        <ui-icon :name="icon" type="solid" :size="30" />
        <br/>
        <div style="color: black">
          {{ icon }}
        </div>
      </div>
    </div>
  </div>`,
});
