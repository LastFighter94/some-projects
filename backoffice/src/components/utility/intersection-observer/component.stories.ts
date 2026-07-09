import type { Meta, StoryFn } from '@storybook/vue3';
import { utilityIntersectionObserver } from '@/components/utility/intersection-observer/index.ts';
import { formButton } from '@/components/form/button';

/**
 * import { utilityIntersectionObserver } from '@/components/utility/intersection-observer';
 */
export default {
  title: 'Components / Utility / IntersectionObserver',
  component: utilityIntersectionObserver,
  tags: ['autodocs'],
  argTypes: {
  },
  args: { // default value
  },
} satisfies Meta<typeof utilityIntersectionObserver>;

export const IntersectionObserver: StoryFn<typeof utilityIntersectionObserver> = (args) => ({
  components: { utilityIntersectionObserver, formButton },
  setup() {
    function onIntersect(observer: IntersectionObserver) {
      // eslint-disable-next-line
      console.log('onIntersect', observer);
    }

    return {
      args,
      onIntersect,
    };
  },
  template: `<div>
    <div v-for="n in 15" :key="n" style="height: 80px; background: #dedede; margin-bottom: 14px; padding: 20px">
      key {{ n }}
    </div>

    <utilityIntersectionObserver v-bind="args" @intersect="onIntersect" check-if-intersecting>
      <div style="height: 80px; background: #f2cfcf; margin-bottom: 14px; padding: 20px">
        On Intersect - emit event in console log
      </div>
    </utilityIntersectionObserver>
    <br/>
    <br/>
    <br/>
    <br/>
  </div>`,
});
