<template>
  <div :class="b()">
    <div :class="b('guests-count')">
      <div :class="b('count-man')">
        <p :class="b('info')">
          <component :is="SvgIcons.profile" :class="b('icon')" />
          Количество мужчин
        </p>
        <ButtonCount v-model="form.men" :class="b('counter')" />
      </div>
      <div :class="b('count-women')">
        <p :class="b('info')">
          <component :is="SvgIcons.women" :class="b('icon')" />
          Количество женщин
        </p>
        <ButtonCount v-model="form.women" :class="b('counter')" />
      </div>
    </div>

    <div :class="b('sober-guests')">
      <p :class="b('info')">
        <component :is="SvgIcons.bottles" :class="b('icon')" />
        Из них непьющих гостей
      </p>
      <ButtonCount v-model="form.sober" :class="b('counter')" />
    </div>

    <div :class="b('event-duration')">
      <p :class="b('info')">
        <component :is="SvgIcons.clock" :class="b('icon')" />
        Продолжительность мероприятия, ч
      </p>
      <ButtonCount v-model="form.duration" :class="b('counter')" />
    </div>

    <div :class="b('season')">
      <p :class="b('info')">
        <component :is="SvgIcons.sun" :class="b('icon')" />
        Время года
      </p>

      <div :class="b('tabs')">
        <UiTabFilter
          v-for="item in seasonFilters"
          :key="item.id"
          :text="item.text"
          :selected="item.selected"
          @update:selected="selectSeason(item.id)"
        />
      </div>
    </div>

    <div :class="b('consumption')">
      <p :class="b('info')">
        <component :is="SvgIcons.circle" :class="b('icon')" />
        Количество потребления
      </p>
      <div :class="b('tabs')">
        <UiTabFilter
          v-for="item in consumptionFilters"
          :key="item.id"
          :text="item.text"
          :selected="item.selected"
          @update:selected="selectConsumption(item.id)"
        />
      </div>
    </div>

    <div :class="b('soft-drinks')">
      <p :class="b('info')">
        <component :is="SvgIcons.cocktail" :class="b('icon')" />
        Безалкогольные напитки
      </p>
      <div :class="b('tabs')">
        <UiTabFilter
          v-for="item in softDrinksFilters"
          :key="item.id"
          :text="item.text"
          :selected="item.selected"
          @update:selected="selectSoftDrinks(item.id)"
        />
      </div>

      <div :class="b('budget')">
        <p :class="b('info')">
          <component :is="SvgIcons.money" :class="b('icon')" />
          Бюджет, ₽ <span :class="b('light-text')">-необязательно</span>
        </p>

        <div :class="b('budget-bottom')">
          <UiInput
            v-model="form.budget"
            :class="b('input')"
            input-type="text"
            placeholder="Введите сумму"
          />
          <div :class="b('buttons')">
            <UiButton
              :class="b('button')"
              name="Рассчитать"
              :size="BtnSizes.VerySlim"
              @click="onCalculate"
            />
            <UiButton
              v-if="isChanged"
              :class="b('button')"
              name="Сбросить"
              :size="BtnSizes.VerySlim"
              :color="BtnColors.GhostLavender"
              @click="clearForm"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes, BtnColors } from '~/shared/ui/ui-button/button/model';
import { UiTabFilter } from '~/shared/ui/tab-filter';
import { ButtonCount } from '~/shared/ui/ui-button/button-count';
import { SvgIcons } from '~/shared/ui/svg/model';
import { UiInput } from '~/shared/ui/ui-input/input';
import {
  seasonFilters as baseSeasonFilters,
  consumptionFilters as baseConsumptionFilters,
  softDrinksFilters as baseSoftDrinksFilters,
} from '~/pages/calculator/components/calculation-block/model';
import { useStyle } from '~/shared/lib/style';

const emit = defineEmits<{ (e: 'calculate'): void }>();

const defaultForm = {
  men: 0,
  women: 0,
  sober: 0,
  duration: 0,
  budget: '',
};

const form = ref({ ...defaultForm });

const seasonFilters = ref([...baseSeasonFilters.value]);
const consumptionFilters = ref([...baseConsumptionFilters.value]);
const softDrinksFilters = ref([...baseSoftDrinksFilters.value]);

const isChanged = computed(() => {
  return (
    JSON.stringify(form.value) !== JSON.stringify(defaultForm) ||
    JSON.stringify(seasonFilters.value) !==
      JSON.stringify(baseSeasonFilters.value) ||
    JSON.stringify(consumptionFilters.value) !==
      JSON.stringify(baseConsumptionFilters.value) ||
    JSON.stringify(softDrinksFilters.value) !==
      JSON.stringify(baseSoftDrinksFilters.value)
  );
});

function selectSeason(id: number) {
  seasonFilters.value = seasonFilters.value.map((f) => ({
    ...f,
    selected: f.id === id,
  }));
}
function selectConsumption(id: number) {
  consumptionFilters.value = consumptionFilters.value.map((f) => ({
    ...f,
    selected: f.id === id,
  }));
}
function selectSoftDrinks(id: number) {
  softDrinksFilters.value = softDrinksFilters.value.map((f) => ({
    ...f,
    selected: f.id === id,
  }));
}

function clearForm() {
  form.value = { ...defaultForm };
  seasonFilters.value = [...baseSeasonFilters.value];
  consumptionFilters.value = [...baseConsumptionFilters.value];
  softDrinksFilters.value = [...baseSoftDrinksFilters.value];
}

function onCalculate() {
  if (isChanged.value) {
    emit('calculate');
  }
}

const { b } = useStyle('calculation-block');
</script>

<style scoped lang="scss">
$block: 'calculation-block';

.#{$block} {
  width: 100%;
  height: max-content;
  padding: 24px 20px;
  border-radius: 16px;
  border: 1px solid color(low-grey);

  @include small-desktop {
    max-width: 670px;
  }

  &__guests-count {
    display: flex;
    gap: 24px;
  }

  &__info {
    display: flex;
    align-items: center;
    gap: 10px;
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 600;
    line-height: 140%;

    @include small-desktop {
      font-size: 16px;
    }
  }

  &__icon {
    width: 16px;
    height: 16px;

    @include small-desktop {
      width: 20px;
      height: 20px;
    }
  }

  &__counter {
    margin-top: 10px;
    max-width: 150px;

    @include small-desktop {
      max-width: 152px;
    }
  }

  &__count-women,
  &__sober-guests,
  &__event-duration,
  &__season,
  &__consumption,
  &__soft-drinks,
  &__budget,
  &__budget-bottom {
    margin-top: 20px;

    @include small-desktop {
      margin-top: 24px;
    }
  }

  &__count-women {
    margin-top: 0;
  }

  &__tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    margin-top: 10px;
  }

  &__light-text {
    font-weight: 500;
    color: color(dark-grey);
  }

  &__budget-bottom {
    display: flex;
    flex-direction: column;
    gap: 20px;

    @include small-desktop {
      gap: 32px;
    }
  }

  &__buttons {
    display: flex;
    flex-direction: column;
    gap: 12px;

    @include small-desktop {
      flex-direction: row;
    }
  }

  &__button {
    height: 46px;

    @include small-desktop {
      min-width: 200px;
      height: 50px;
    }
  }

  &__input {
    @include small-desktop {
      max-width: 234px !important;
    }
  }
}
</style>
