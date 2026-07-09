<template>
  <div :class="b()">
    <div :class="b('head')">
      <h4 :class="b('head-title')">Мои организации</h4>
      <NuxtLink :class="b('link')" to="/">
        <p :class="b('link-text')">Изменить</p>
        <SvgIcon
          width="16px"
          height="16px"
          name="arrowRight"
          :class="b('arrow-right')"
        />
      </NuxtLink>
    </div>
    <div :class="b('body')">
      <template v-if="haveOrganizations">
        <div :class="b('row')">ООО «СтройПром»</div>
        <div :class="b('row')">ИП «ТурЛидер»</div>
        <div :class="b('row')">ООО «СтройПром»</div>
      </template>
      <div v-else :class="b('no-organizations-block')">
        <div :class="b('no-organizations')">Добавьте организации,</div>
        <div :class="b('no-organizations')">
          чтобы совершать покупки как юридическое лицо
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { SvgIcon } from '~/shared/ui/svg';

const haveOrganizations = ref(false);

const { b } = useStyle('profile-my-organizations');
</script>

<style scoped lang="scss">
$block: 'profile-my-organizations';

.#{$block} {
  padding: 24px;
  border-radius: 16px;
  background: color(light-grey);
  display: none;

  @include small-desktop {
    display: block;
  }

  &__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__head-title {
    color: color(text-pr);
    font-size: 20px;
    font-weight: 600;
    line-height: 130%;
  }

  &__link {
    display: flex;
    align-items: center;
    gap: 4px;
    text-decoration: none;
  }

  &__link-text {
    color: color(amethyst-purple);
    font-weight: 600;
    line-height: 140%;
  }

  &__body {
    margin-top: 20px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__row {
    padding-bottom: 10px;
    border-bottom: 1px solid color(low-grey);
  }

  &__no-organizations {
    color: color(dark-grey);
    font-weight: 500;
    line-height: 140%;
    letter-spacing: 0.16px;
  }
}
</style>
