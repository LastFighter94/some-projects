<template>
  <UiContainer>
    <div :class="b(true)">
      <h2 :class="b('title')">
        ВЫБИРАЙТЕ <b :class="b('title-bold')">ЗАЩИТУ ОТ СОЛНЦА</b>
      </h2>

      <div :class="b('content')">
        <PersonalizedSecurityCard
          :title="PersonalizedSecurityCardOptionEnum.TEXTURE"
          :options="textureOptions"
          :selected="selectedTexture"
          @select="handleTextureSelect"
        />

        <PersonalizedSecurityCard
          :title="PersonalizedSecurityCardOptionEnum.USAGE_AREA"
          :options="filteredUsageAreas"
          :selected="selectedUsageArea"
          @select="handleUsageAreaSelect"
        />
      </div>

      <div :class="[b('dropdown-container'), { 'is-open': isDropdownOpen }]">
        <div :class="b('selected')" @click="handleDropdownToggle">
          <span>{{ selectedOption }}</span>
        </div>

        <transition name="dropdown-fade">
          <div v-show="isDropdownOpen" :class="b('options')">
            <div
              v-for="(option, index) in getDropDownOptionList"
              :key="index"
              :class="b('option')"
              @click="handleOptionSelect(option)"
            >
              {{ option }}
            </div>
          </div>
        </transition>
      </div>

      <transition name="card-scale-fade" mode="out-in">
        <div
          :key="selectedOption"
          :class="
            b('dropdown-content', {
              usage: selectedOption === 'ЗОНА ПРИМЕНЕНИЯ',
            })
          "
        >
          <PersonalizedSecurityCard
            v-if="selectedOption === PersonalizedSecurityCardOptionEnum.TEXTURE"
            :title="PersonalizedSecurityCardOptionEnum.TEXTURE"
            :options="textureOptions"
            :selected="selectedTexture"
            @select="handleTextureSelect"
          />

          <PersonalizedSecurityCard
            v-if="
              selectedOption === PersonalizedSecurityCardOptionEnum.USAGE_AREA
            "
            :title="PersonalizedSecurityCardOptionEnum.USAGE_AREA"
            :options="filteredUsageAreas"
            :selected="selectedUsageArea"
            @select="handleUsageAreaSelect"
          />
        </div>
      </transition>

      <div :class="b('button-container')">
        <FormButton
          :class="b('care-selector-button')"
          :size="ButtonSize.LARGE"
          animated
          @click="handleSubmit"
        >
          ПОДОБРАТЬ УХОД
        </FormButton>
      </div>

      <div :class="b(true)">
        <UiSkeleton v-if="isLoading" height="358px" />
        <template v-else>
          <div :class="b('banner-section')">
            <ProductSwiper
              v-if="customProducts?.length"
              :products="customProducts as ProductCardData[]"
              navigation-props
            />
          </div>
        </template>
      </div>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { ButtonSize, FormButton } from '@/shared/ui/form/button';
import { PersonalizedSecurityCard } from '@/pages/posovetudermatologa/components/personalized-security-card';
import { UiContainer } from '@/shared/ui/blocks/container';
import {
  PersonalizedSecurityCardOption,
  PersonalizedSecurityCardOptionEnum,
  PersonalizedSecurityCardOptionType,
  PRODUCT_CODES_MAP,
  Texture,
  Area,
} from '@/pages/posovetudermatologa/components/personalized-security';
import { ProductCardData } from '@/features/product/card';
import { UiSkeleton } from '@/shared/ui/skeleton';
import { ProductSwiper } from '@/features/product/products-swiper';
import useBrandProducts from '@/entities/brand-products/composables/useBrandProducts';
import { BrandProductCodes } from '@/entities/brand-products/model';

const textureOptions = ref<PersonalizedSecurityCardOption[]>([
  { id: 1, text: 'крем', zonesIds: [1] },
  { id: 2, text: 'спрей', zonesIds: [1, 2] },
  { id: 3, text: 'гель', zonesIds: [1, 2] },
  { id: 4, text: 'флюид', zonesIds: [1] },
  { id: 5, text: 'молочко', zonesIds: [1, 2] },
  { id: 6, text: 'масло', zonesIds: [2, 3] },
]);

const usageAreas = ref<PersonalizedSecurityCardOption[]>([
  { id: 1, text: 'лицо' },
  { id: 2, text: 'тело' },
  { id: 3, text: 'кончики волос' },
]);

const { fetchCustomProducts, customProducts, isLoading } = useBrandProducts();

const isDropdownOpen = ref(false);
const selectedOption = ref<PersonalizedSecurityCardOptionType>(
  PersonalizedSecurityCardOptionEnum.TEXTURE,
);
const selectedTexture = ref<PersonalizedSecurityCardOption | null>(
  textureOptions.value[0],
);
const selectedUsageArea = ref<PersonalizedSecurityCardOption | null>(
  usageAreas.value[0],
);

const dropdownOptionList = [
  PersonalizedSecurityCardOptionEnum.TEXTURE,
  PersonalizedSecurityCardOptionEnum.USAGE_AREA,
];

const getDropDownOptionList = computed(() => {
  return dropdownOptionList.filter((option) => option !== selectedOption.value);
});

const filteredUsageAreas = computed(() => {
  if (selectedTexture.value?.zonesIds) {
    return usageAreas.value.filter((area) =>
      selectedTexture.value!.zonesIds!.includes(area.id),
    );
  }
  return usageAreas.value;
});

const getCardOptions = computed<PersonalizedSecurityCardOption[]>(() =>
  selectedOption.value === PersonalizedSecurityCardOptionEnum.TEXTURE
    ? textureOptions.value
    : usageAreas.value,
);

function handleDropdownToggle() {
  isDropdownOpen.value = !isDropdownOpen.value;
}

function handleOptionSelect(option: PersonalizedSecurityCardOptionType) {
  selectedOption.value = option;
  isDropdownOpen.value = false;
}

function handleTextureSelect(option: PersonalizedSecurityCardOption) {
  selectedTexture.value = option;
  const areas = filteredUsageAreas.value;
  const [firstArea] = areas;
  if (firstArea) {
    selectedUsageArea.value = firstArea;
  } else {
    selectedUsageArea.value = null;
  }
}

function handleUsageAreaSelect(option: PersonalizedSecurityCardOption) {
  selectedUsageArea.value = option;
}

async function handleSubmit() {
  const texture = selectedTexture.value?.text;
  const area = selectedUsageArea.value?.text;

  const code = (PRODUCT_CODES_MAP[texture as Texture] as Record<Area, string>)[
    area as Area
  ];

  await fetchCustomProducts(code as BrandProductCodes);
}

const { b } = useStyle('personalized-security');
</script>

<style scoped lang="scss">
$block: 'personalized-security';

.#{$block} {
  margin-top: 60px;
  padding: 0 10px;

  &__title {
    font-family: 'Futura PT', sans-serif;
    font-weight: 400;
    text-align: center;
    font-size: 33px;
    margin-bottom: 22px;

    @include tablet {
      font-size: 65px;
    }

    &-bold {
      font-family: 'Futura PT', sans-serif;
      font-weight: 400;
      font-size: 33px;
      letter-spacing: 0.02em;
      line-height: 105%;

      @include tablet {
        display: block;
        font-size: 65px;
        line-height: 65px;
        font-weight: 500;
      }
    }
  }

  &__option,
  &__selected {
    padding: 15px 0;
    width: 100%;
    border-radius: 40px;
    background-color: rgb(255, 131, 0);
  }

  &__option {
    margin: 2px 0;
  }

  &__dropdown-container {
    position: relative;
    width: 100%;
    color: white;
    border-radius: 47px;
    text-align: center;

    @include tablet {
      display: none;
    }

    &:after {
      content: '';
      display: inline-block;
      width: 10px;
      height: 10px;
      background-image: url('@/assets/icons/solid/polygon.svg');
      background-repeat: no-repeat;
      position: absolute;
      top: 20px;
      right: 25px;
      transition: transform 0.3s ease;
    }

    &.is-open {
      &:after {
        transform: rotate(180deg);
      }
    }
  }

  &__dropdown-content {
    @include tablet {
      display: none;
    }
  }

  &__button-container {
    width: 100%;
    display: flex;
    align-items: center;
    margin-top: 25px;

    @include tablet {
      margin-top: 33px;
    }
  }

  &__care-selector-button {
    margin: 0 auto;
    padding: 15px 48px;
    border-radius: 30px;
    background-color: color(citrus-blaze);
    color: color(white-light);
    font-size: 19px;
    font-weight: 400;
    max-width: 372px;
    min-width: 300px;

    &:hover:not(:disabled) {
      background-color: color(citrus-blaze);
    }

    @include tablet {
      padding: 15px 103px;
      border-radius: 30px;
      min-width: 372px;
    }
  }
  &__content {
    display: none;

    @include tablet {
      display: flex;
      justify-content: center;
      gap: 21px;
    }
  }

  .dropdown-fade-enter-active,
  .dropdown-fade-leave-active {
    transition: all 0.1s cubic-bezier(0.25, 0.8, 0.25, 1);
    will-change: opacity, transform;
  }

  .dropdown-fade-enter-from,
  .dropdown-fade-leave-to {
    opacity: 0;
    transform: translateY(-8px) scale(0.98);
  }

  .dropdown-fade-enter-to,
  .dropdown-fade-leave-from {
    opacity: 1;
    transform: translateY(0) scale(1);
  }

  .card-scale-fade-enter-active,
  .card-scale-fade-leave-active {
    transition: all 0.1s cubic-bezier(0.6, 0.05, 0.28, 0.91);
    transform-origin: top center;
  }

  .card-scale-fade-enter-from,
  .card-scale-fade-leave-to {
    opacity: 0;
    transform: scale(0.95);
    filter: blur(4px);
  }

  .card-scale-fade-enter-to,
  .card-scale-fade-leave-from {
    opacity: 1;
    transform: scale(1);
    filter: blur(0);
  }
}
</style>
