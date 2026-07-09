<template>
  <div :class="b(true)">
    <p :class="b('title')">Фармацевт/Провизор</p>

    <div>
      <div :class="b('description')">
        <p>
          «Аптечная сеть 36,6» – лидер в Московском регионе и одна из крупнейших
          аптечных сетей в стране. Компания существует почти три десятилетия,
          развивается и укрепляет свои позиции. Мы стремимся помогать людям
          вести здоровый образ жизни, способствовать их долголетию и
          благополучию.
        </p>
        <p>
          Основными брендами компании являются аптеки «36,6», «Горздрав»,
          «КалинаФарм» и «ЛекОптТорг». Каждый год мы открываем новые аптеки,
          расширяя регионы своего присутствия.
        </p>
        <p>
          Под управлением «Аптечной сети 36,6» находится более 2 000 аптек в 10
          регионах присутствия: в Москве и Московской области, Санкт-Петербурге
          и Ленинградской области, Сочи, Воронеже, Калуге, Великом Новгороде,
          Твери и других городах.
        </p>
        <p>
          Мы приглашаем в команду фармацевтов и провизоров. С нами у вас
          получится обрести работу мечты, ведь мы:
        </p>
      </div>

      <div :class="b('offers')">
        <div v-for="(item, index) in jobOfferDetails" :key="index">
          <p :class="b('offer-title')">{{ item.title }}</p>
          <ul :class="b('list')">
            <li
              v-for="(point, idx) in item.list"
              :key="idx"
              :class="b('list-point')"
            >
              {{ point }}
            </li>
          </ul>
        </div>
      </div>

      <div :class="b('join-block')">
        <p :class="b('offer-title')">
          Присоединяйтесь к команде профессионалов!
        </p>
        <p :class="b('job-text')">{{ getJobText }}</p>
        <FormButton
          :block="false"
          :class="b('submit-button')"
          :size="ButtonSize.EXTRA_SMALL"
          @click="openInformationModal"
        >
          ОТКЛИКНУТЬСЯ НА ВАКАНСИЮ
        </FormButton>

        <p :class="b('more-vacations-text')">
          Другие вакансии нашей компании вы найдете на сайте
          <NuxtLink>hh.ru</NuxtLink>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { ButtonSize, FormButton } from '@/shared/ui/form/button';
import { useStyle } from '@/shared/lib/style';

const emit = defineEmits(['open-modal']);

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const jobOfferDetails = ref([
  {
    title: '1. Платим больше, чем конкуренты',
    list: [
      '63 000р – 125 000р за 15 рабочих смен;',
      'лучшие первостольники зарабатывают 132 000р – 170 000р за 15 рабочих смен.',
    ],
  },
  {
    title: '2. Выполняем обязательства перед сотрудниками',
    list: [
      'Официально оформляем на работу с первого дня, оплачиваем отпуск и больничные;',
      'Бесплатно выдаем комфортную и современную форму;',
      'Обеспечиваем контроль здоровья и безопасности на рабочем месте.',
    ],
  },
  {
    title: '3. Подбираем удобный график и аптеку рядом с домом',
    list: [
      'график работы: 1/3, 2/2, 5/2, 15/15;',
      'вы всегда можете узнать адрес ближайшего к вам аптечного пункта в нашем приложении или на сайте.',
    ],
  },
  {
    title: '4. Предоставляем жилье',
    list: [
      'для сотрудников, не имеющих своего жилья, а также для иногородних сотрудников на льготных условиях.',
    ],
  },
  {
    title: '5. Обучаем навыкам искреннего сервиса и общению с людьми',
    list: [
      'мы развиваем аптеки нового формата, где используем современные процессы и методы работы, качественные технологии, широкий ассортимент лекарственных средств, а также высокий клиентский сервис.',
    ],
  },
]);

const getJobText = computed(() => {
  return isDefaultTheme
    ? '36,6 – РАБОТА СО СМЫСЛОМ!'
    : '«ГОРЗДРАВ» - РАБОТА СО СМЫСЛОМ!';
});

function openInformationModal() {
  emit('open-modal');
}

const { b } = useStyle('job-description');
</script>

<style scoped lang="scss">
$block: 'job-description';

.#{$block} {
  &__title {
    @include fontMedH2;
    margin-bottom: 5px;
  }

  &__description {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-bottom: 20px;
    @include fontCapture(19px);

    @include tablet {
      @include fontRegular15;
    }

    @include desktop {
      @include fontRegular;
    }
  }

  &__list {
    padding-left: 16px;
    @include fontRegular;
  }

  &__offers {
    display: flex;
    flex-direction: column;
    gap: 20px;
    margin-bottom: 20px;
  }

  &__list-point {
    &::marker {
      color: color(primary);
    }
  }

  &__join-block {
    margin-bottom: 20px;
  }

  &__submit-button {
    display: none;

    @include tablet {
      display: block;
      font-weight: 400 !important;
      width: max-content !important;
      padding: 0 !important;
    }
  }

  &__job-text {
    color: color(primary);
    margin: 10px 0;
  }

  &__more-vacations-text {
    @include fontBoldCapture;

    @include tablet {
      display: none;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__offer-title {
      @include fontBoldH5;
      margin-bottom: 10px;
    }

    &__job-text {
      @include fontRegH4;
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__offer-title {
      @include fontBoldRegular;
    }
  }
}
</style>
