import type { Meta, StoryFn } from '@storybook/vue3';
import { FormButton } from '@/shared/ui/form/button';
import { UtilityIntersectionObserver } from '@/shared/ui/utility/intersection-observer/index.ts';

/**
 * import { UtilityIntersectionObserver } from '@/components/utility/intersection-observer';
 */
export default {
  title: 'Shared / Utility / IntersectionObserver',
  component: UtilityIntersectionObserver,
  tags: ['autodocs'],
  argTypes: {},
  args: {
    // default value
  },
} satisfies Meta<typeof UtilityIntersectionObserver>;

export const IntersectionObserver: StoryFn<
  typeof UtilityIntersectionObserver
> = (args) => ({
  components: { UtilityIntersectionObserver, FormButton },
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

    <UtilityIntersectionObserver v-bind="args" @intersect="onIntersect" check-if-intersecting>
      <div style="height: 80px; background: #f2cfcf; margin-bottom: 14px; padding: 20px">
        On Intersect - emit event in console log
      </div>
    </UtilityIntersectionObserver>
    <br/>
    <br/>
    <br/>
    <br/>
  </div>`,
});
