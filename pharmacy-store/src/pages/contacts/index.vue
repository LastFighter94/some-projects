<template>
  <UiBreadcrumbs :list="breadcrumbs" />
  <UiContainer>
    <div :class="b(true)">
      <div :class="b('section')">
        <div :class="b('head')">
          <div :class="b('title-block')">
            <h1 :class="b('title')">
              {{ $t('contacts.contacts')
              }}<span v-if="isGzTheme">: {{ $t('contacts.addressAnd') }}</span>
            </h1>

            <div v-if="isDefaultTheme">
              <p :class="b('info')">
                {{ $t('contacts.OOO') }}
              </p>
              <p :class="b('reg-font-info')">
                {{ $t('contacts.curAddress') }}
              </p>
              <p :class="b('reg-font-info')">
                {{ $t('contacts.INN') }} 7705947629
              </p>
              <p :class="b('reg-font-info')">
                {{ $t('contacts.KPP') }} 770501001
              </p>
              <p :class="b('reg-font-info')">
                {{ $t('contacts.OGRN') }} 1117746309526
              </p>
              <p :class="b('info')">
                {{ $t('contacts.phone') }}:
                <a :class="b('phone-link')" href="tel:+74957976336">
                  +7 (495) 797-63-36
                </a>
              </p>
              <p :class="b('info')">
                {{ $t('contacts.mail') }}:
                <a :class="b('mail-link')" href="mailto:feedback@366.ru">
                  feedback@366.ru
                </a>
              </p>
              <p :class="b('info-social')">
                <a href="https://vk.com/apteka36i6">
                  <UiIcon
                    width="30"
                    height="30"
                    type="solid"
                    :name="IconName.VKONTACTE"
                  />
                </a>

                <a href="https://ok.ru/group/57486618853421">
                  <UiIcon
                    width="30"
                    height="30"
                    type="solid"
                    :name="IconName.ODNOKLASSNIKI"
                  />
                </a>
              </p>
            </div>
          </div>

          <div :class="b('info-block')">
            <h2 :class="b('block-title')">{{ $t('contacts.callUs') }}</h2>
            <p :class="b('info')">{{ $t('contacts.anyQuestions') }}:</p>
            <p :class="b('info')">
              <a
                :class="b('phone-link')"
                :href="`tel:${getPhone().replace(/\s+/g, '')}`"
              >
                <UiIcon
                  v-if="isGzTheme"
                  width="20"
                  height="20"
                  :name="IconName.CALL"
                />
                {{ getPhone() }}
              </a>
              {{ $t('contacts.inMoskow') }}
            </p>
            <p :class="b('info')">
              <a
                :class="b('phone-link')"
                :href="isGzTheme ? 'tel:+78007009300' : 'tel:+78007003660'"
              >
                <UiIcon
                  v-if="isGzTheme"
                  width="20"
                  height="20"
                  :name="IconName.CALL"
                />
                {{ isGzTheme ? '8 800 700 9 300' : '8 800 700 3 660' }}
              </a>
              {{ $t('contacts.inPeter') }}
            </p>
            <p v-if="isGzTheme" :class="b('info')">
              {{ $t('contacts.ourClientService') }}
            </p>
            <p :class="b('info')">{{ $t('contacts.addressOffer') }}:</p>
            <p :class="b('info')">
              <a
                :class="b('mail-link')"
                :href="
                  isGzTheme
                    ? 'mailto:feedback@gorzdrav.org'
                    : 'mailto:feedback@366.ru'
                "
              >
                {{ isGzTheme ? 'feedback@gorzdrav.org' : ' feedback@366.ru' }}
              </a>
              <span v-if="isDefaultTheme">
                {{ $t('contacts.orThrough') }}
                <NuxtLink :class="b('link')" :to="routerPath.feedback()">
                  {{ $t('contacts.feedbackForm') }}
                </NuxtLink>
              </span>
            </p>
          </div>

          <div v-if="isGzTheme" :class="b('info-block')">
            <h2 :class="b('block-title')">{{ $t('contacts.centerOffice') }}</h2>
            <p :class="b('info')">
              {{ $t('contacts.centerOfficeAddress') }}
            </p>
          </div>

          <div v-if="isGzTheme" :class="b('info-block')">
            <h2 :class="b('block-title')">
              {{ $t('contacts.interactionManufacturers') }}
            </h2>
            <p :class="b('info')">
              <a :class="b('mail-link')" href="mailto:commercial@gorzdrav.org">
                commercial@gorzdrav.org
              </a>
            </p>
          </div>

          <div :class="b('info-block')">
            <h2 :class="b('block-title')">{{ $t('contacts.rent') }}</h2>
            <h3 :class="b('block-sub-title')">
              {{ $t('contacts.reqForPremises') }}:
            </h3>
            <p :class="b('info')">
              {{ $t('contacts.reqs') }}
            </p>
            <template v-if="isDefaultTheme">
              <br />
              <p :class="b('info')">
                {{ $t('contacts.pavlovDenis') }}
              </p>
            </template>
            <a
              :class="b('mail-link')"
              :href="isGzTheme ? 'mailto:arenda@gorzdrav.org' : 'arenda@366.ru'"
            >
              {{ isGzTheme ? 'arenda@gorzdrav.org' : 'pavlov.d.i@366.ru' }}
            </a>
          </div>

          <div :class="b('info-block')">
            <h2 :class="b('block-title')">
              {{ $t('contacts.sublease') }}
            </h2>
            <h3 :class="b('block-sub-title')">
              {{ $t('contacts.area') }}
            </h3>
            <template v-if="isDefaultTheme">
              <p :class="b('info')">
                {{ $t('contacts.pokachailoSvetlana') }}
              </p>
              <p :class="b('info')">
                {{ $t('contacts.managerRealEstate') }}
              </p>
            </template>
            <p :class="b('info')">
              <a
                :class="b('phone-link')"
                :href="isGzTheme ? 'tel:+74957978686' : 'tel:+79647976898'"
              >
                <UiIcon
                  v-if="isGzTheme"
                  width="20"
                  height="20"
                  :name="IconName.CALL"
                />
                {{ isGzTheme ? '+7 (495) 797-86-86' : '+7(964)797-68-98' }}
              </a>
              {{ isGzTheme ? 'доб. 1088, 1084, 1026, 1272' : '' }}
            </p>
            <p v-if="isGzTheme" :class="b('info')">
              <a :class="b('phone-link')" href="tel:+79150835663">
                <UiIcon width="20" height="20" :name="IconName.CALL" />
                +7 (915) 083-56-63
              </a>
            </p>
            <p :class="b('info')">
              <a
                :class="b('mail-link')"
                :href="
                  isGzTheme
                    ? 'mailto:subarenda@gorzdrav.org'
                    : 'mailto:pokachailo.s.v@366.ru'
                "
              >
                {{
                  isGzTheme ? 'subarenda@gorzdrav.org' : 'pokachailo.s.v@366.ru'
                }}
              </a>
            </p>
          </div>

          <div :class="b('info-block')">
            <h2 :class="b('block-title')">{{ $t('contacts.resPerson') }}:</h2>

            <div :class="b('responsible-card')">
              <div :class="b('avatar-block')">
                <UiIcon
                  width="230px"
                  height="230px"
                  type="solid"
                  is-filled
                  :name="IconName.AVATAR_PLACEHOLDER"
                />
              </div>
              <div :class="b('user-info-block')">
                <p :class="b('reg-font-info')">
                  {{ $t('contacts.fullName') }}:
                  {{
                    isGzTheme
                      ? 'Чепурнова Наталья Александровна'
                      : 'Бекназарян Роман Андреевич'
                  }}
                </p>
                <p :class="b('reg-font-info')">
                  {{ $t('contacts.education') }}:
                  {{
                    isGzTheme
                      ? 'Медицинский университет "Реавиз"'
                      : '"Люберецкий Медицинский Колледж"'
                  }}
                </p>
                <p :class="b('reg-font-info')">
                  {{ $t('contacts.spec') }}:
                  {{ isGzTheme ? 'Провизор' : 'Фармация' }}
                </p>
                <p :class="b('reg-font-info')">
                  {{ $t('contacts.experience') }}:
                  {{ isGzTheme ? 10 : 6 }}
                  {{ $t('contacts.years') }}
                </p>
                <p :class="b('reg-font-info')">
                  {{ $t('contacts.mail') }}:
                  {{
                    isGzTheme
                      ? 'martyshkina.n.a@366.ru'
                      : 'beknazaryan.r.a@366.ru'
                  }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { useRequestURL, useRuntimeConfig } from 'nuxt/app';
import { UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { UiContainer } from '@/shared/ui/blocks/container';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { microMarkupConfig, seoConfig } from '@/shared/config/';
import { routerPath } from '@/router';
import { useCityStore } from '@/entities/city';
import getPhone from '@/entities/common/phones/composables/get-phone';

const cityStore = useCityStore();
const pageUrl = useRequestURL();
const {
  public: { isGzTheme, isDefaultTheme },
} = useRuntimeConfig();
const breadcrumbs = [
  {
    name: cityStore.mainPageName,
    link: routerPath.index(),
  },
  {
    name: 'Контактные данные',
  },
];

useHead(microMarkupConfig.contactsPage());
useSeoMeta(seoConfig.contactsPage(pageUrl));
const { b } = useStyle('contacts');
</script>

<style lang="scss" scoped>
$block: 'contacts';

.#{$block} {
  padding: 16px;

  &__info-block {
    margin-bottom: 16px;
  }

  &__block-title {
    margin-bottom: 6px;
  }

  &__block-sub-title {
    @include fontBoldRegular;
    margin-bottom: 10px;
  }

  &__info {
    @include fontRegular;
    display: flex;
    gap: 5px;
  }

  &__link {
    color: color(primary);
    text-decoration: none;

    @include hover {
      color: color(secondary);
    }
  }

  &__phone-link,
  &__mail-link {
    display: flex;
    gap: 4px;
    color: color(primary);
    text-decoration: none;
    white-space: nowrap;
    width: fit-content;

    @include hover {
      color: color(secondary);
    }
  }

  &__responsible-card {
    display: flex;
    width: 100%;
    max-width: 700px;
  }

  &__user-info-block {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 10px;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__title {
      @include fontMed34;
      margin-bottom: 20px;
    }

    &__block-title {
      @include fontMedH3;
    }

    &__info {
      @include fontRegular;
      margin-bottom: 10px;
    }

    &__avatar-block {
      padding: 10px;
      border-right: 1px solid color(grey-concrete);
    }

    &__reg-font-info {
      @include fontRegular;
    }

    &__phone-link {
      @include fontBoldRegular;
    }

    &__mail-link {
      @include fontMedRegular;
    }

    &__responsible-card {
      border: 1px solid color(grey-concrete);
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__title {
      @include fontBoldH3;
      margin-bottom: 10px;
    }

    &__title-block {
      margin-bottom: 20px;
    }

    &__block-title {
      @include fontH2;
    }

    &__info {
      @include fontBoldRegular;
      margin-bottom: 2px;
    }

    &__reg-font-info {
      @include fontRegular;
      margin-bottom: 2px;
    }

    &__info-social {
      margin-top: 8px;
      display: flex;
      gap: 5px;
    }

    &__phone-link {
      @include fontMedRegular;
    }

    &__mail-link {
      @include fontBoldRegular;
    }

    &__avatar-block {
      border-radius: 14px;
      overflow: hidden;
    }

    &__responsible-card {
      border-bottom: 1px solid color(grey-concrete);
      padding-bottom: 10px;
    }
  }
}
</style>
