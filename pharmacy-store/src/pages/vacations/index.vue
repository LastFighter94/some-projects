<template>
  <div :class="b(true)">
    <UiBreadcrumbs :list="getBreadCrumbs" />

    <UiContainer>
      <div :class="b('vacations-block')">
        <p :class="b('title')">Вакансии сети аптек {{ getPharmacyName }}</p>
        <div :class="b('content')">
          <div :class="b('description')">
            <div>
              <p :class="b('sub-title')">
                Присоединяйтесь к команде профессионалов ГК Аптечная сеть 36,6!
              </p>
            </div>
            <div :class="b('contact-block')">
              <p>
                Если Вас интересуют вакансии в офисе, направляйте Ваше
                письмо/резюме на почту
                <a href="mailto:hr_dep@366.ru" :class="b('contact')">
                  hr_dep@366.ru
                </a>
              </p>
              <p>
                Или позвоните по телефону:
                <a href="tel:8(800)600-62-32" :class="b('contact')">
                  8(800)600-62-32
                </a>
              </p>
              <FormButton
                :block="false"
                :class="b('submit-button')"
                :size="ButtonSize.EXTRA_SMALL"
                @click="openModal"
              >
                ОТКЛИКНУТЬСЯ НА ВАКАНСИЮ
              </FormButton>
            </div>

            <VacationsJobDescription @open-modal="openModal" />
          </div>

          <div :class="b('image-block')">
            <img
              :src="getVacationImage"
              alt=""
              :class="b('img-vacation')"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </UiContainer>
    <VacationsInformationModal
      v-if="isModalOpened"
      :is-modal-opened="isModalOpened"
      @close-modal="closeModal"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRequestURL, useRuntimeConfig } from 'nuxt/app';
import { ButtonSize, FormButton } from '@/shared/ui/form/button';
import { VacationsInformationModal } from '@/pages/vacations/components/information-modal';
import { VacationsJobDescription } from '@/pages/vacations/components/job-description';
import VacationImage366 from '@/public/vacation/vacation-image-366.jpg';
import VacationImageGz from '@/public/vacation/vacation-image-gz.jpg';
import { UiContainer } from '@/shared/ui/blocks/container';
import { UiBreadcrumbs, Breadcrumb } from '@/shared/ui/breadcrumbs';
import { useStyle } from '@/shared/lib/style';
import { routerPath } from '@/router';
import { seoConfig } from '@/shared/config';

const isModalOpened = ref(false);

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const getPharmacyName = computed(() => {
  return isDefaultTheme ? '36,6' : 'ГОРЗДРАВ';
});

const getVacationImage = computed(() => {
  return isDefaultTheme ? VacationImage366 : VacationImageGz;
});
const pageUrl = useRequestURL();
const getBreadCrumbs = ref<Breadcrumb[]>([
  {
    name: 'Главная',
    link: routerPath.index(),
  },
  {
    name: `Фармацевт вакансии в Москве, провизор в аптеке ${getPharmacyName.value}, работа фармацевтом`,
  },
]);

function closeModal() {
  isModalOpened.value = false;
}

function openModal() {
  isModalOpened.value = true;
}

const { b } = useStyle('vacations');

useSeoMeta(seoConfig.vacationsPage(pageUrl));

onMounted(() => {
  setTimeout(() => {
    openModal();
  }, 1000);
});
</script>

<style scoped lang="scss">
$block: 'vacations';

.#{$block} {
  margin-bottom: 50px;

  &__title {
    padding: 0 16px;

    @include tablet {
      padding: 0;
    }
  }

  &__content {
    display: flex;
    flex-direction: column-reverse;
    padding: 0 16px;
    width: 100%;

    @include tablet {
      padding: 0;
      flex-direction: row;
      border-bottom: 1px solid color(grey-concrete);
    }
  }

  &__img-mobile {
    width: 100%;
    border-radius: 10px;

    @include tablet {
      display: none;
    }
  }

  &__img-vacation {
    width: 100%;
    margin-bottom: 25px;
  }

  &__contact-block {
    @include fontBoldCapture(19px);
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-bottom: 15px;

    @include tablet {
      @include fontBold15;
    }

    @include desktop {
      @include fontBoldRegular;
    }
  }

  &__contact {
    text-decoration: none;
    color: color(primary);

    @include hover {
      color: color(primary);
    }
  }

  &__description {
    @include tablet {
      width: 60%;
    }
  }

  &__image-block {
    @include tablet {
      width: 40%;
    }
  }

  &__submit-button {
    font-weight: 400 !important;
    width: max-content !important;
    padding: 0 !important;
    @include fontCapture(19px);

    @include tablet {
      display: none;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__title {
      @include fontMedH3Little;
      margin-bottom: 10px;

      @include tablet {
        @include fontMedH2(30px);
      }

      @include desktop {
        @include fontMed34;
        margin-bottom: 20px;
      }
    }

    &__sub-title {
      @include fontH4;

      @include desktop {
        @include fontMedH3;
      }
    }

    &__vacations-block {
      @include small-desktop {
        padding: 20px;
        border: 1px solid color(grey-concrete);
      }

      @include desktop {
        padding: 20px 24px;
      }
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__title {
      @include fontH2;
      margin: 10px 0;
    }

    &__sub-title {
      @include fontMedH2;
      line-height: 33px;
    }

    &__img-vacation {
      border-radius: 10px;
    }

    &__description {
      padding: 10px 10px 10px 0;
    }
  }
}
</style>
