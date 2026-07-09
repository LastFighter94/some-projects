<template>
  <!-- ПЛАТЕЖНЫЕ КАРТЫ -->
  <div :class="b('block')">
    <span :class="b('title')">Платежные карты</span>

    <div
      v-for="card in cards"
      :key="card"
      ref="el => wrappers[index] = el"
      :class="b('block--sub-block-with-action', { withBorder: true })"
    >
      <div :class="b('card-info')">
        <SvgIcon name="svgCard" width="26px" height="26px" />

        <div :class="b('card-info--content')">
          <span :class="b('card-main-info')">MIR **** 1234</span>

          <div>
            <span :class="b('card-holder', { name: true })">
              ABYTBEK UULU
            </span>

            <span
              v-if="card === activeCardId"
              :class="b('card-holder', { 'active-status': true })"
            >
              Используется
            </span>
          </div>
        </div>
      </div>

      <div :class="b('dropdown-wrapper')">
        <SvgIcon
          :class="b('dropdown-wrapper--icon', { active: openId === card })"
          name="svgDots"
          width="24px"
          height="24px"
          @click.stop="toggleCard(card)"
        />

        <div v-if="openId === card" :class="b('dropdown')">
          <div :class="b('dropdown-item')" @click="handleMakeMainCard(card)">
            Сделать основной
          </div>
          <div :class="b('dropdown-item')" @click="handleDeleteCard(card)">
            Удалить карту
          </div>
        </div>
      </div>
    </div>

    <UiButton
      :color="BtnColors.Secondary"
      name="Добавить карту"
      icon="svgPlus"
      @click="emit('add-card')"
    />

    <span :class="b('card-note-text')">
      Карта используется для автоматических списаний по подписке
    </span>
  </div>

  <!-- АККАУНТ -->
  <div :class="b('block')">
    <div :class="b('block--sub-block-with-action')">
      <span :class="b('title')">Управление аккаунтом</span>

      <div :ref="deleteUserDropdown.wrapperRef" :class="b('dropdown-wrapper')">
        <SvgIcon
          :class="
            b('dropdown-wrapper--icon', {
              active: !!deleteUserDropdown.isOpen.value,
            })
          "
          name="svgDots"
          width="24px"
          height="24px"
          @click.stop="deleteUserDropdown.toggle"
        />

        <div v-if="deleteUserDropdown.isOpen.value" :class="b('dropdown')">
          <div
            :class="b('dropdown-item')"
            @click="emit('delete-personal-data')"
          >
            Удалить аккаунт
          </div>
        </div>
      </div>
    </div>

    <div :class="b('block--logout')" @click="emit('logout')">
      <SvgIcon
        :class="b('block--logout-svg')"
        name="svgLogout"
        width="24px"
        height="24px"
      />

      <span :class="b('block--logout-text')"> Выйти из аккаунта </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { SvgIcon } from '~/shared/ui/svg';
import { UiButton } from '~/shared/ui/button';
import { BtnColors } from '~/shared/ui/button/model';
import { useDropdown } from '~/shared/composition/useDropDown';

defineProps<{
  activeCardId: number;
  cards: number[];
}>();

const emit = defineEmits<{
  (e: 'add-card'): void;
  (e: 'delete-card', id: number): void;
  (e: 'delete-personal-data'): void;
  (e: 'logout'): void;
  (e: 'make-main-card', id: number): void;
}>();

const { b } = useStyle('profile-actions');

const openId = ref<number | null>(null);
const wrappers = ref<HTMLElement[]>([]);

const toggleCard = (id: number) => {
  openId.value = openId.value === id ? null : id;
};

const handleDeleteCard = (id: number) => {
  emit('delete-card', id);
  openId.value = null;
};

const handleMakeMainCard = (id: number) => {
  emit('make-main-card', id);
  openId.value = null;
};

const deleteUserDropdown = useDropdown();

const handleClickOutsideCard = (event: MouseEvent) => {
  if (!openId.value) return;

  const clickedInside = wrappers.value.some((wrapper) =>
    wrapper?.contains(event.target as Node),
  );

  if (!clickedInside) {
    openId.value = null;
  }
};

onMounted(() => {
  document.addEventListener('click', handleClickOutsideCard);
});

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutsideCard);
});
</script>

<style scoped lang="scss">
$block: 'profile-actions';

.#{$block} {
  display: none;
  flex-direction: column;
  gap: 16px;

  @include tablet {
    display: flex;
  }

  &__block {
    padding: 16px;
    background-color: color('white');
    display: flex;
    flex-direction: column;
    gap: 16px;
    border-radius: 24px;

    @include tablet {
      padding: 24px;
    }

    &--userInfo {
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
    }

    &--sub-block-with-action {
      display: flex;
      justify-content: space-between;
      align-items: center;

      &--withBorder {
        border: 1px solid color('bg-neutral-subtle');
        border-radius: 16px;
        padding: 12px;
        gap: 8px;
      }
    }

    &--logout {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }

    &--logout-svg {
      color: color('accent-error-disabled');
    }

    &--logout-text {
      color: color('border-accent-error-default');
    }
  }

  &__card-info {
    display: flex;
    gap: 8px;
    align-items: center;

    &--content {
      display: flex;
      flex-direction: column;
    }
  }

  &__card-main-info {
    color: color('base-color');
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 140%; /* 19.6px */
    letter-spacing: 0.12px;
  }

  &__card-holder {
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 140%; /* 16.8px */
    letter-spacing: 0.1px;

    &--name {
      color: color('base-secondary');
      margin-right: 4px;
    }

    &--active-status {
      color: color('bg-accent-success-default');
    }
  }

  &__title {
    font-size: 20px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%; /* 24px */
    letter-spacing: -0.2px;
  }

  &__card-note-text {
    color: color('base-secondary');
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 140%; /* 19.6px */
    letter-spacing: 0.12px;
  }

  //

  &__dropdown-wrapper {
    position: relative;
    display: inline-flex;

    &--icon {
      color: color('base-secondary');

      &--active {
        color: color('border-interactive-default');
      }
    }
  }

  &__dropdown {
    position: absolute;
    top: 32px;
    right: 0;
    background-color: color('white');
    border-radius: 12px;
    padding: 8px 0;
    min-width: 220px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
    z-index: 10;
  }

  &__dropdown-item {
    padding: 10px;
    cursor: pointer;
    font-size: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
</style>
