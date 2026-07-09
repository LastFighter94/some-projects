import type { Meta, StoryFn } from '@storybook/vue3';
import UiIcon from './component.vue';
import { IconName } from '@/shared/ui/icon/model.ts';

const outlineIcons = import.meta.glob('@/assets/icons/outline/*.svg');
const solidIcons = import.meta.glob('@/assets/icons/solid/*.svg');

const listIcons = Object.keys(outlineIcons).map((path) =>
  path.replace('/src/assets/icons/outline/', '').replace('.svg', ''),
);
const solidListIcons = Object.keys(solidIcons).map((path) =>
  path.replace('/src/assets/icons/solid/', '').replace('.svg', ''),
);

/**
 * import { UiIcon } from '@/shared/ui/icon';
 */
export default {
  title: 'Shared / Ui / Icon',
  component: UiIcon,
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: { type: 'select', options: Object.values(IconName) },
    },
  },
  args: {
    name: IconName.MINUS,
    width: '10',
    height: '10',
    type: 'outline',
  },
} satisfies Meta<typeof UiIcon>;

export const AllIcons: StoryFn<typeof UiIcon> = (args) => ({
  components: { UiIcon },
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
        <ui-icon :name="icon" width="20" height="20" />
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
        <ui-icon :name="icon" type="solid" width="20" height="20" />
        <br/>
        <div style="color: black">
          {{ icon }}
        </div>
      </div>
    </div>
  </div>`,
});
