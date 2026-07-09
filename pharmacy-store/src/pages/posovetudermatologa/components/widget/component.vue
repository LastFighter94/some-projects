<template>
  <div :class="b(true)">
    <PosovetudermatologaBanner />
    <MarqueeBanner text="РИСКИ" :element-count="30" />
    <Risks />
    <PersonalizedSecurity />
    <EffectiveSecurity />
    <DoYouKnow />
    <Care />
    <TakePart />
    <Certificates />
    <Giveaway />
    <Description />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { PosovetudermatologaBanner } from '@/pages/posovetudermatologa/components/banner';
import { MarqueeBanner } from '@/pages/posovetudermatologa/components/marquee-banner';
import { Risks } from '@/pages/posovetudermatologa/components/risks';
import { PersonalizedSecurity } from '@/pages/posovetudermatologa/components/personalized-security';
import { EffectiveSecurity } from '@/pages/posovetudermatologa/components/effective-security';
import { DoYouKnow } from '@/pages/posovetudermatologa/components/do-you-know';
import { Care } from '@/pages/posovetudermatologa/components/care';
import { TakePart } from '@/pages/posovetudermatologa/components/take-part';
import { Certificates } from '@/pages/posovetudermatologa/components/certificates';
import { Giveaway } from '@/pages/posovetudermatologa/components/giveaway';
import { Description } from '@/pages/posovetudermatologa/components/description';

const { b } = useStyle('posovetudermatologa-widget');
</script>

<style scoped lang="scss">
$block: 'posovetudermatologa-widget';

.#{$block} {
  font-family: 'Futura PT', sans-serif;
  font-weight: 400;
}
</style>
