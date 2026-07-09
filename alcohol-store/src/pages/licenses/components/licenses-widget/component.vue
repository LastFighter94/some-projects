<template>
  <UiContainer>
    <div :class="b()">
      <h1 :class="b('title')">Лицензии и документы</h1>
      <LicensesOfficialWorkBanner :class="b('work-banner')" />
      <LicensesGallery :class="b('gallery')" />
      <EventsBlock />
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { LicensesOfficialWorkBanner } from '~/pages/licenses/components/official-work-banner';
import { UiContainer } from '~/shared/ui/blocks/container';
import { LicensesGallery } from '~/pages/licenses/components/license-gallery';
import { EventsBlock } from '~/features/events-block';
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('licenses-widget');
</script>

<style scoped lang="scss">
$block: 'licenses-widget';

.#{$block} {
  &__title {
    margin-top: 14px;
    color: color(dark-violet);
    font-size: 28px;
    font-weight: 700;
    line-height: 120%;
  }

  &__work-banner {
    margin-top: 20px;

    @include small-desktop {
      margin-top: 32px;
    }
  }

  &__gallery {
    margin-top: 32px;

    @include small-desktop {
      margin-top: 80px;
    }
  }
}
</style>
