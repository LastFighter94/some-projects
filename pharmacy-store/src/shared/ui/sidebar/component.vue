<template>
  <div :class="b(true, { show, side })" @click.self="closeSidebar">
    <div :class="b('sidebar')">
      <div :class="b('close-icon-container')">
        <UiIcon
          :name="IconName.CROSS"
          width="15"
          height="15"
          :class="b('close-icon')"
          @click="closeSidebar"
        />
      </div>

      <div :class="b('sidebar-content')">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineProps, onBeforeUnmount, onMounted, PropType, watch } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { lockBodyScroll, unlockBodyScroll } from '@/shared/lib/lock-scroll';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { SidebarSide } from '@/shared/ui/sidebar/model';

const props = defineProps({
  /**
   * Выбор стороны
   */
  side: {
    type: String as PropType<SidebarSide>,
    default: SidebarSide.RIGHT,
  },
  /**
   * v-model:show
   */
  show: {
    type: Boolean,
    default: false,
  },
});

onMounted(() => {
  if (props.show) {
    onOpen();
  }
});

onBeforeUnmount(() => {
  onClose();
});

watch(
  () => props.show,
  (value) => {
    if (value) {
      onOpen();
    } else {
      onClose();
    }
  },
);

function onOpen() {
  lockBodyScroll();
}

function onClose() {
  unlockBodyScroll();
}

function closeSidebar() {
  onClose();
  emit('update:show', false);
  emit('close');
}

defineExpose({ closeSidebar });
const emit = defineEmits(['update:show', 'close']);
const { b } = useStyle('ui-sidebar');
</script>

<style scoped lang="scss">
$block: ui-sidebar;

.#{$block} {
  position: fixed;
  width: 100%;
  height: 100%;
  background-color: color(black-dark, 0.75);
  top: 0;
  left: 0;
  z-index: 99;
  display: none;

  &__sidebar {
    position: absolute;
    top: 0;
    width: 100%;
    height: 100%;
    background-color: color(white-light);

    @include tablet {
      width: 620px;
    }
  }

  &--show {
    display: block;
  }

  &--side {
    &--right {
      .#{$block} {
        &__sidebar {
          right: -100%;
        }
      }
    }

    &--left {
      .#{$block} {
        &__sidebar {
          left: -100%;
        }
      }
    }
  }

  &__close-icon-container {
    position: absolute;
    left: -37px;
    top: 10px;
    width: 27px;
    height: 27px;
    color: color(white-light);
    background: color(white-light, 0.1);
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 10px;

    @include hover {
      cursor: pointer;
      background: color(white-light, 0.2);
    }
  }

  &__sidebar-content {
    width: 100%;
    height: 100%;
  }
}

.ui-sidebar--show.ui-sidebar--side--right .ui-sidebar__sidebar {
  right: 0;
}

.ui-sidebar--show.ui-sidebar--side--left .ui-sidebar__sidebar {
  left: 0;
}
</style>
