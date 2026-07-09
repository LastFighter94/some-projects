import type { Meta, StoryFn } from '@storybook/vue3';
import PageHeaderBanner from './component.vue';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnColors } from '~/shared/ui/ui-button/button/model.ts';
import { Media } from '~/shared/lib/media.ts';
import PartnerHeaderBanner from '~/assets/images/partners/header-banner.png';
import PartnerHeaderBannerMobile from '~/assets/images/partners/header-banner-mobile.png';

export default {
  title: 'Features / Static Pages / Page header banner',
  component: PageHeaderBanner,
  tags: ['autodocs'],
  args: {
    title: 'Станьте партнёром WineStreet',
    text: 'Доступ к тысячам клиентов, маркетинговая поддержка и надёжное партнёрство. Присоединяйтесь к нашей винной платформе!',
  },
} satisfies Meta<typeof PageHeaderBanner>;

export const Default: StoryFn<typeof PageHeaderBanner> = (args) => ({
  components: { PageHeaderBanner, UiButton },
  setup() {
    return {
      args,
      img: PartnerHeaderBanner,
      imgMobile: PartnerHeaderBannerMobile,
      media: `(min-width: ${Media.smallTablet}px)`,
      BtnColors,
    };
  },
  template: `
      <PageHeaderBanner v-bind="args">
        <template #action>
          <UiButton
              name="Стать партнером"
              :color="BtnColors.GhostLavender"
              style="margin-top: 24px;"
          />
        </template>
        <template #default>
          <source
              :srcset="img"
              :media="media"
              type="image/png"
          />

          <img
              :src="imgMobile"
              alt="Станьте партнёром WineStreet"
              draggable="false"
          />
        </template>
      </PageHeaderBanner>`,
});
