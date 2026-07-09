<template>
  <div :class="b()">
    <svg v-if="type === UiLoaderTypes.circle" :class="b()" :width="size" :height="size" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" stroke="currentColor">
      <g fill="none" fill-rule="evenodd">
        <g transform="translate(2 2)" stroke-width="3">
          <circle :stroke-opacity="isSuccess ? 1 : .5" cx="18" cy="18" r="18" />
          <path v-if="!isSuccess" d="M36 18c0-9.94-8.06-18-18-18">
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 18 18"
              to="360 18 18"
              dur="1s"
              repeatCount="indefinite" />
          </path>
        </g>

        <g v-if="isSuccess" id="check-accent" transform="translate(11, 14)" fill="currentColor" fill-rule="nonzero">
          <path d="M17.7521592,0.267466558 C17.3958977,-0.0891555193 16.8213385,-0.0891555193 16.465077,0.267466558 L5.67932782,10.8665457 L1.52205219,6.78797846 C1.16900778,6.44820056 0.61375599,6.44820056 0.26071159,6.78797846 C0.0940212023,6.95179838 0,7.17664412 0,7.4114537 C0,7.64626327 0.0940212023,7.87110902 0.26071159,8.03492894 L5.0357867,12.7369714 C5.39616973,13.0876762 5.96248591,13.0876762 6.32286894,12.7369714 L17.7392884,1.51441704 C17.9059788,1.35059712 18,1.12575137 18,0.890941799 C18,0.656132226 17.9059788,0.431286481 17.7392884,0.267466558 L17.7521592,0.267466558 Z" id="Path" />
        </g>
      </g>
    </svg>

    <progress
      v-if="type === UiLoaderTypes.linear && !isSuccess"
      :class="b('linear')"
    />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/utils/style.ts';
import { UiLoaderTypes } from './model';

defineProps({
  /**
     * Размер лоадера
     */
  size: {
    type: Number,
    default: 30,
  },
  /**
     * Успешный вариант
     */
  isSuccess: {
    type: Boolean,
    default: false,
  },
  /**
     * Тип лоадера
     */
  type: {
    type: String,
    validator: (val: UiLoaderTypes) => Object.values(UiLoaderTypes).includes(val),
    default: UiLoaderTypes.circle,
  },
});

const { b } = useStyle('ui-loader');
</script>

<style scoped lang="scss">
.ui-loader {
  display: block;
}

.ui-loader__linear {
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  border: none;
  height: 8px;
  width: 100%;
  color: color('tertiary-hover');
  background-color: color('primary-blue', 0.2);
  border-radius: 100px;
}

.ui-loader__linear::-webkit-progress-bar {
  background-color: transparent;
}

/* Determinate */
.ui-loader__linear::-webkit-progress-value {
  background-color: currentColor;
  transition: all 0.2s;
}

.ui-loader__linear::-moz-progress-bar {
  background-color: currentColor;
  transition: all 0.2s;
}

.ui-loader__linear::-ms-fill {
  border: none;
  background-color: currentColor;
  transition: all 0.2s;
}

.ui-loader__linear:indeterminate {
  background-size: 200% 100%;
  background-image: linear-gradient(to right, transparent 50%, currentColor 50%, currentColor 60%, transparent 60%, transparent 71.5%, currentColor 71.5%, currentColor 84%, transparent 84%);
  animation: ui-loader-linear 2s infinite linear;
}

.ui-loader__linear:indeterminate::-moz-progress-bar {
  background-color: transparent;
}

.ui-loader__linear:indeterminate::-ms-fill {
  animation-name: none;
}

@keyframes ui-loader-linear {
  0% {
    background-size: 200% 100%;
    background-position: left -31.25% top 0%;
  }
  50% {
    background-size: 800% 100%;
    background-position: left -49% top 0%;
  }
  100% {
    background-size: 400% 100%;
    background-position: left -102% top 0%;
  }
}
</style>
