<template>
  <section :class="b(true)">
    <div :class="b('content')">
      <h2 :class="b('title')">Стать участником Клуба легко!</h2>
      <p :class="b('description')">
        Зарегистрируйте виртуальную карту Клуба 36,6 в личном кабинете на нашем
        сайте или в мобильном приложении.
      </p>

      <div :class="b('app-info')">
        <UiIcon
          :class="b('app-qr-icon')"
          :name="IconName.LOYALTY_CLUB_QR"
          width="106"
          height="106"
          is-filled
        />

        <div :class="b('app-links-container')">
          <UiIcon
            :class="b('app-link-icon')"
            :name="IconName.APPSTORE"
            width="150"
            height="50"
            type="solid"
            is-filled
          />

          <UiIcon
            :class="b('app-link-icon')"
            :name="IconName.GOOGLEPLAY"
            width="150"
            height="50"
            type="solid"
            is-filled
          />
        </div>
      </div>
    </div>

    <div :class="b('member-icon-container')">
      <UiIcon
        :class="b('member-section-icon')"
        :name="IconName.MEMBER_SECTION_BG"
        type="solid"
        width="auto"
        height="auto"
        is-filled
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';

const { b } = useStyle('member-section');
</script>

<style scoped lang="scss">
$block: member-section;

.#{$block} {
  padding: 23px 16px 0 16px;
  background: color(grey-blue);
  max-width: 1600px;

  @include tablet {
    border-radius: 40px;
    margin: 0 16px;
    padding: 60px 100px 0 100px;
    width: calc(100% - 32px);
  }

  @include small-desktop {
    display: flex;
    justify-content: space-between;
    padding: 60px 0 0 100px;
    align-items: center;
    margin: 0 auto;
  }

  &__content {
    max-width: 480px;
    min-width: 305px;
  }

  &__title {
    @include fontBoldH4;
    line-height: 28px;
    color: color(white-light);
    margin-bottom: 16px;

    @include tablet {
      @include fontBoldH2;
      line-height: 36px;
    }
  }

  &__description {
    @include fontCapture;
    color: color(white-light);
    margin-bottom: 16px;

    @include tablet {
      @include fontRegular;
    }
  }

  &__app-links-container {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 20px;

    @include tablet {
      flex-direction: column;
      gap: 8px;
    }
  }

  &__member-icon-container {
    position: relative;
    margin: 0 auto;

    @include small-desktop {
      margin: 0;
      width: 577px;
      height: 415px;
    }
  }

  &__member-section-icon {
    @include small-desktop {
      width: 100%;
      height: 100%;

      :deep(.ui-icon__svg) {
        width: 577px;
        height: 415px;
        flex-shrink: 0;
      }
    }
  }

  &__app-info {
    display: flex;
    gap: 26px;

    @include small-desktop {
      padding-bottom: 60px;
    }
  }

  &__app-qr-icon {
    display: none;

    @include tablet {
      display: block;
    }
  }
}
</style>
