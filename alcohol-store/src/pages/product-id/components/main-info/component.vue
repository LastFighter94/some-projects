<template>
  <div :class="b()">
    <p :class="b('title')">{{ title }}</p>

    <div :class="b('about')">
      <TransitionGroup name="info" tag="div" :class="b('about')">
        <div
          v-for="(info, index) in visibleInfo"
          v-show="info.value"
          :key="index"
          :class="b('about-content')"
        >
          <p :class="b('text')">{{ info.name }}</p>
          <span :class="b('dotted')" />
          <p :class="b('value')">
            {{ info.value }}
            <SvgIcon
              v-if="info.copyable"
              :class="b('copy-icon')"
              name="copy"
              role="button"
              tabindex="0"
              @click="(onCopy(info.value), toggleShowAlert())"
            />
          </p>
        </div>
      </TransitionGroup>

      <p :class="b('show-all')" @click="toggleShowAll">
        {{ showAllLabel }}
        <SvgIcon
          :class="
            b('arrow', {
              rotated: showAll && items.length > initialVisibleCount,
            })
          "
          name="arrowLeft"
        />
      </p>
      <p :class="b('value')" role="button" tabindex="0" @click="scrollToAbout">
        {{ footerTitle }}
      </p>
    </div>
    <UiAlert
      :class="b('alert', { 'show-alert': showAlert })"
      text="Артикул скопирован"
      icon
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { SvgIcon } from '~/shared/ui/svg';
import type { IAttributeData } from '~/pages/product-id/model';
import { UiAlert } from '~/shared/ui/alert';
import { useStyle } from '~/shared/lib/style';

const props = withDefaults(
  defineProps<{
    title?: string;
    footerTitle?: string;
    initialVisibleCount?: number;
    showAllLabel?: string;
    scrollTargetId?: string;
    headerOffset?: number;
    items: IAttributeData[];
  }>(),
  {
    title: 'О товаре',
    initialVisibleCount: 8,
    showAllLabel: 'Все характеристики',
    scrollTargetId: 'product-about',
    headerOffset: 0,
    footerTitle: undefined,
  },
);

const showAll = ref(false);
const showAlert = ref(false);

const visibleInfo = computed(() =>
  showAll.value ? props.items : props.items.slice(0, props.initialVisibleCount),
);

function toggleShowAll() {
  showAll.value = !showAll.value;
}

function toggleShowAlert() {
  showAlert.value = true;
  setTimeout(() => {
    showAlert.value = false;
  }, 3000);
}

async function onCopy(value: string) {
  try {
    await navigator.clipboard.writeText(value);
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error(e);
  }
}

function scrollToAbout() {
  const el = document.getElementById(props.scrollTargetId);
  if (!el) return;
  const top =
    el.getBoundingClientRect().top +
    window.pageYOffset -
    (props.headerOffset + 60);
  window.scrollTo({ top, behavior: 'smooth' });
}

const { b } = useStyle('product-main-info');
</script>

<style scoped lang="scss">
$block: 'product-main-info';

.#{$block} {
  position: relative;
  margin-top: 20px;

  &__title {
    font-weight: 600;
    font-size: 20px;
    line-height: 120%;
  }

  &__about {
    margin-top: 12px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-height: 260px;
    overflow: auto;
  }

  &__about-content {
    display: flex;
    align-items: flex-end;
    width: 100%;
    min-height: 20px;
  }

  &__text {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
    white-space: nowrap;
    margin-right: 4px;
  }

  &__dotted {
    flex: 1;
    border-bottom: 1px dotted color(low-violet);
    margin: 0 4px;
    transform: translateY(-1px);
  }

  &__value,
  &__show-all {
    width: 38%;
    display: flex;
    align-items: center;
    gap: 4px;
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
    text-align: right;
    transition: color 0.2s;

    @include hover {
      color: color(bluebell);
    }

    @include tablet {
      width: 60%;
    }
  }

  &__value {
    white-space: pre-line;
    text-align: start;

    @include desktop {
      white-space: nowrap;
    }
  }

  &__show-all {
    margin-top: 4px;
    width: max-content;
    cursor: pointer;
    user-select: none;

    @include tablet {
      font-size: 16px;
    }
  }

  &__arrow {
    transform: rotate(-90deg);
    transition: transform 0.2s ease;

    &--rotated {
      transform: rotate(90deg);
    }
  }

  &__copy-icon {
    color: color(dark-grey);
    cursor: pointer;
  }

  &__alert {
    width: 100%;
    display: none;
    position: fixed;
    top: 20%;
    right: 0;
    z-index: 1000;
    @include small-desktop {
      width: max-content;
      top: 27%;
      right: 15.6%;
    }

    &--show-alert {
      display: flex;
    }
  }
}
</style>
