<template>
  <UiContainer>
    <div :class="b('')">
      <div :class="b('wrapper')">
        <div :class="b('left')">
          <SubDivisionHead />

          <SubDivisionParagraphSection :class="b('top-section')">
            <template #content>
              <p :class="b('text')">
                Начнём с краткой характеристики портвейна. Это креплёное вино из
                Португалии, алкоголь плюс-минус 20%, делают его путём
                выдерживания вина в бочках и добавления бренди во время
                ферментации. Портвейн сладкий, крепкий и насыщенный. Это если
                коротко обо всех, а если разобрать стили этого напитка, то
                каждый из них удивит чем‑то своим.
              </p>
            </template>
          </SubDivisionParagraphSection>

          <img :class="b('image-large')" :src="MainImage" alt="" />

          <div :class="b('mobile-select')">
            <p
              :class="
                b('mobile-select-text', {
                  'without-border-bottom': isListOpened,
                })
              "
              @click="toggleList"
            >
              Содержание статьи
              <SvgIcon
                :class="b('arrow-icon', { 'is-rotated': isListOpened })"
                name="arrowLeft"
              />
            </p>

            <div v-if="isListOpened" :class="b('mobile-select-list')">
              <p
                v-for="item in listItemData"
                :key="item.id"
                :class="
                  b('mobile-select-list-item', {
                    'is-active': activeId === item.id,
                  })
                "
                @click="scrollToSection(item.id)"
              >
                {{ item.label }}
              </p>
            </div>
          </div>

          <SubDivisionParagraphSection ref="sectionRuby">
            <template #content>
              <p :class="b('section-title')">Руби (Ruby)</p>
              <p :class="b('text')">
                Ruby — имеет простой и фруктовый характер. Не без сладости,
                конечно. Среди своих собратьев лучше всех сохранил винный вкус.
                Интенсивный красный цвет, лёгкие танины, свежесть и нотки ягод,
                слив и фиников — все это тоже про рубиновый портвейн. Он,
                кстати, и самый недорогой из всех стилей. Связано это с тем, что
                его производство немного легче, ведь в бочке он проводит только
                около двух лет перед розливом. Портвейн Руби может хранится в
                открытой бутылке около двух недель.
              </p>

              <p :class="b('drink-with')">С чем пить</p>

              <p :class="b('text')">
                Представьте себе теплый вишневый пирог, который отлично оттенит
                нотки ягод в портвейне, или пахучий сыр с плесенью, который
                создаст гастрономическое состязание между интенсивными солеными
                и сладкими вкусами.
              </p>

              <div :class="b('products')">
                <ProductCardGrid
                  v-for="product in products.slice(0, 2)"
                  :key="product.id"
                  :product="product"
                  :index="1"
                />
              </div>
            </template>
          </SubDivisionParagraphSection>

          <SubDivisionSlider :id="2" :gallery="gallery" />

          <SubDivisionParagraphSection ref="sectionTawny">
            <template #content>
              <p :class="b('section-title')">Тони (Tawny)</p>
              <p :class="b('text')">
                Если свежесть и фруктовость — это про Руби, то про портвейн Тони
                такое нельзя сказать. Это сложный, насыщенный и мощный напиток,
                который подарит нотки орехов, карамели, ирисок, ванили и дыма.
                Также можно услышать аромат сушёного апельсина и сладкого
                инжира. Такое кардинальное отличие во вкусе во многом из-за
                выдержки: тут она не менее 3х лет.
              </p>

              <p :class="b('drink-with')">С чем пить</p>

              <p :class="b('text')">
                Так как здесь совершенно другой дегустационный профиль, то и
                блюда будут отличаться. Это крепленое вино подойдет к множеству
                десертов. Это и чизкейк с карамелью, и шоколадный торт, и
                шарлотка с корицей, даже кокосовые десерты окажутся к стати!
              </p>
            </template>
          </SubDivisionParagraphSection>

          <SubDivisionParagraphSection ref="sectionBrandy">
            <template #content>
              <p :class="b('section-title')">Бренди/Коньяк</p>
              <p :class="b('text')">
                Бренди и коньяк — это фактически одно и то же за тем
                исключением, что коньяк производят только в одноименной
                провинции во Франции (ну, еще в России позволительно так
                называть), а вот бренди — по всему миру. Способ приготовления,
                выдержки и вкус, в целом, похожи, поэтому включаем эти два
                напитка в одну графу, но для справедливости приведем отдельные
                цифры по их продажам.
              </p>

              <div :class="b('alcohol-count')">
                <p :class="b('text')">• Бренди — 57.2 млн. ящиков</p>
                <p :class="b('text')">• Коньяк — 5.5 млн. ящиков</p>
              </div>

              <img :class="b('image-large')" :src="SecondImage" alt="" />
              <p :class="b('bottom-text')">
                График продаж бренди и коньяка за 2023 год
              </p>
            </template>
          </SubDivisionParagraphSection>

          <SubDivisionParagraphSection ref="sectionSpanishWine">
            <template #content>
              <p :class="b('section-title')">Популярные испанские вина</p>
              <p :class="b('text')">
                В Испании выращивается множество национальных сортов винограда.
                Для красных используют преимущественно сорта Темпранильо,
                <span :class="b('text-purple')">Гарнача</span> и
                <span :class="b('text-purple')">Кариньяно</span> , для белых —
                Альбранильо, Айрен и Москатель.
              </p>

              <p :class="[b('text'), b('with-margin-top')]">
                Когда речь заходит о классическом красном испанском вине, чаще
                всего говорят
                <span :class="b('text-purple')">
                  о винах из винограда Темпранильо
                </span>
                . Этот виноград даёт полнотелые, насыщенные вина с длительным
                послевкусием и мягкими танинами. Более глубокий вкус им придаёт
                выдержка в дубовых бочках. Лучшие вина из Темпранильо поразят
                вас многогранным фруктовым букетом, лёгкой, живой и одновременно
                плотной структурой.
              </p>

              <div :class="b('gallery')">
                <div :class="b('gallery-desktop')">
                  <img :class="b('gallery-image')" :src="GalleryImage" alt="" />
                  <img
                    :class="b('gallery-image')"
                    :src="GalleryImage1"
                    alt=""
                  />
                </div>
                <div :class="b('gallery-mobile')">
                  <ProductMobileSlide
                    class="mobile"
                    :gallery="gallery"
                    :autoplay-delay="4000"
                    slide-height="450px"
                    autoplay
                    :is-modal="false"
                  />
                </div>
              </div>
            </template>
          </SubDivisionParagraphSection>

          <SubDivisionParagraphSection ref="sectionPopularSpanishWine">
            <template #content>
              <p :class="b('section-title')">Популярные испанские вина</p>
              <p :class="b('text')">
                В Испании выращивается множество национальных сортов винограда.
                Для красных используют преимущественно сорта Темпранильо,
                <span :class="b('text-purple')">Гарнача</span> и
                <span :class="b('text-purple')">Кариньяно</span> , для белых —
                Альбранильо, Айрен и Москатель.
              </p>

              <p :class="[b('text'), b('with-margin-top')]">
                Когда речь заходит о классическом красном испанском вине, чаще
                всего говорят
                <span :class="b('text-purple')">
                  о винах из винограда Темпранильо
                </span>
                . Этот виноград даёт полнотелые, насыщенные вина с длительным
                послевкусием и мягкими танинами. Более глубокий вкус им придаёт
                выдержка в дубовых бочках. Лучшие вина из Темпранильо поразят
                вас многогранным фруктовым букетом, лёгкой, живой и одновременно
                плотной структурой.
              </p>

              <div :class="b('drink-types')">
                <DrinkTypeCardItem
                  variant="primary"
                  title="Белое Вино"
                  :image-url="DrinkTypeImage"
                />
                <DrinkTypeCardItem
                  variant="primary"
                  title="Красное Вино"
                  :image-url="DrinkTypeImage"
                />
              </div>
            </template>
          </SubDivisionParagraphSection>

          <SubDivisionParagraphSection ref="sectionFromHistory">
            <template #content>
              <p :class="b('section-title')">Из истории</p>
              <p :class="b('text')">
                Лайм и мяту еще в 16 веке добавляли в ром пираты. Ром тогда был
                очень грубый на вкус, да и для профилактики простуды, которая
                так нередка в море, тоже отличное средство. Такой коктейль
                назывался Драк.
              </p>

              <p :class="[b('text'), b('with-margin-top')]">
                Пираты, конечно, где только не побывали, где только не оставили
                след от «мятно-лаймового рома», но прижился он на Кубе. Именно
                здесь он особенно пришелся по вкусу местным жителям, именно
                отсюда он начинает свое покорение мира.
              </p>

              <div :class="b('notification')">
                <p :class="b('text')">
                  Возможно, этому поспособствовало и то, что именно здесь Дон
                  Факундо Бакарди Массо основывает производство легендарного
                  рома Bacardi, и этот напиток из любимого только пиратами
                  становится почитаемым в светских кругах.
                </p>
              </div>

              <p :class="[b('text'), b('with-margin-top')]">
                Кстати, мохито стал таким популярным, можно сказать, совершенно
                случайно.
              </p>
            </template>
          </SubDivisionParagraphSection>

          <SubDivisionParagraphSection>
            <template #content>
              <p :class="b('section-title')">Рецепт коктейля</p>

              <p :class="b('sub-title')">Ингредиенты</p>
              <div :class="b('list')">
                <p :class="b('text')">• Водка — 30 мл</p>
                <p :class="b('text')">• Апельсиновый сок — 150 мл</p>
                <p :class="b('text')">• Гальяно ликёр — 15 мл</p>
              </div>

              <p :class="[b('sub-title'), b('sub-title-margin-top')]">
                Как сделать
              </p>
              <div :class="b('list')">
                <p :class="b('text')">
                  1 шейкере со льдом взболтайте водку и сок
                </p>
                <p :class="b('text')">
                  2 Перелейте через стрейнер содержимое шейкера в коллинз или
                  хайбол со льдом
                </p>
                <p :class="b('text')">3 Долейте Гальяно</p>
                <p :class="b('text')">4 Украсьте долькой апельсина</p>

                <div :class="b('gallery')">
                  <div :class="b('gallery-desktop')">
                    <img
                      :class="b('gallery-image-small')"
                      :src="GalleryImage"
                      alt=""
                    />
                    <img
                      :class="b('gallery-image-small')"
                      :src="GalleryImage1"
                      alt=""
                    />
                  </div>
                  <div :class="b('gallery-mobile')">
                    <ProductMobileSlide
                      class="mobile"
                      :gallery="gallery"
                      :autoplay-delay="4000"
                      slide-height="257px"
                      autoplay
                      :is-modal="false"
                    />
                  </div>
                </div>
              </div>
            </template>
          </SubDivisionParagraphSection>

          <SubDivisionParagraphSection>
            <template #content>
              <p :class="b('section-title')">Из истории</p>

              <p :class="b('text')">
                Лайм и мяту еще в 16 веке добавляли в ром пираты. Ром тогда был
                очень грубый на вкус, да и для профилактики простуды, которая
                так нередка в море, тоже отличное средство. Такой коктейль
                назывался Драк.
              </p>

              <p :class="[b('text'), b('with-margin-top')]">
                Пираты, конечно, где только не побывали, где только не оставили
                след от «мятно-лаймового рома», но прижился он на Кубе. Именно
                здесь он особенно пришелся по вкусу местным жителям, именно
                отсюда он начинает свое покорение мира.
              </p>

              <div :class="b('users-feedback')">
                <div :class="b('top')">
                  <div :class="b('image-container')">
                    <img :class="b('user-image')" :src="UserImage" alt="user" />
                  </div>
                  <div :class="b('user-info')">
                    <p :class="b('user-name')">Дима Масленников</p>
                    <p :class="b('user-profession')">Блогер</p>
                  </div>
                </div>

                <p :class="b('text')">
                  Алкоголь стал играть огромную роль в моей жизни. Влияние было
                  столь велико, что я решил разбить виноградник в Провансе, на
                  собственной территории. Я вместе со своей женой решили
                  рискнуть и вместо таких сортов винограда как Сира, Гренаш и
                  Мурведр, которые хорошо себя ведут в этом климате, решили
                  выбрать Каберне Совиньон и Пино Нуар.
                </p>
              </div>
            </template>
          </SubDivisionParagraphSection>
        </div>

        <div :class="b('right')">
          <SubDivisionSidebar @scroll-to-section="scrollToSection" />
        </div>
      </div>

      <ArticlesBlock
        :id="8"
        :class="b('other-articles')"
        name="Другие интересные статьи"
        :button-text="'Смотреть все статьи'"
      />

      <ProductsBlock
        :id="1"
        :class="b('suggested')"
        name="Вам может понравиться"
        :products="products"
      />

      <EventsBlock />
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { ComponentPublicInstance } from 'vue';

import { UiContainer } from '~/shared/ui/blocks/container';
import { SubDivisionSidebar } from '~/pages/article/subdivision/components/sidebar';
import { SubDivisionHead } from '~/pages/article/subdivision/components/head';
import { SubDivisionParagraphSection } from '~/pages/article/subdivision/components/paragraph-section';
import MainImage from '~/assets/images/subdivision.png';
import SecondImage from '~/assets/images/subdivision1.png';
import GalleryImage from '~/assets/images/subdivision-gallery-image.png';
import GalleryImage1 from '~/assets/images/subdivision-gallery-image1.png';
import DrinkTypeImage from '~/assets/images/whiskey.png';
import UserImage from '~/assets/images/subdivision-user.png';
import { ProductCardGrid } from '~/features//product-card-grid';
import { products } from '~/features/model';
import { DrinkTypeCardItem } from '~/pages/article/components/drink-type-card-item';
import { ArticlesBlock } from '~/features/articles-block';
import { ProductsBlock } from '~/features//products-block';
import { EventsBlock } from '~/features/events-block';
import { SvgIcon } from '~/shared/ui/svg';
import { listItemData } from '~/pages/article/subdivision/components/sidebar/model';
import { SubDivisionSlider } from '~/pages/article/subdivision/components/slider';
import { ProductMobileSlide } from '~/features/mobile-slide';
import { isPseudoMobile } from '~/shared/lib/browser';
import { useStyle } from '~/shared/lib/style';
import { articleApi, type ArticlePage } from '~/entities/article';
import { currentPages, routerName } from '~/router';
import { useBreadCrumbsStore } from '~/entities/breadCrumbStore/store.ts';

const route = useRoute();
const pageId = route.params.id as string;

// getting data by article id
const { data } = await useAsyncData<ArticlePage | null>(
  'getArticlePage',
  () => {
    return articleApi.getById(pageId);
  },
);

// data.title - into breadCrumbs
const breadCrumbsArr = [];

breadCrumbsArr.push({
  name: 'Главная',
  link: currentPages[routerName.INDEX],
});

if (data.value) {
  breadCrumbsArr.push({
    name: data.value.title,
  });
}

useBreadCrumbsStore().setBreadCrumbsArr(breadCrumbsArr);

const gallery = [
  { id: 0, imageUrl: MainImage },
  { id: 1, imageUrl: SecondImage },
  { id: 2, imageUrl: GalleryImage },
  { id: 3, imageUrl: GalleryImage1 },
  { id: 4, imageUrl: DrinkTypeImage },
];

const sectionRuby = ref<ComponentPublicInstance | HTMLElement | null>(null);
const sectionTawny = ref<ComponentPublicInstance | HTMLElement | null>(null);
const sectionBrandy = ref<ComponentPublicInstance | HTMLElement | null>(null);
const sectionSpanishWine = ref<ComponentPublicInstance | HTMLElement | null>(
  null,
);
const sectionPopularSpanishWine = ref<
  ComponentPublicInstance | HTMLElement | null
>(null);
const sectionFromHistory = ref<ComponentPublicInstance | HTMLElement | null>(
  null,
);

const sectionRefs = [
  sectionRuby,
  sectionTawny,
  sectionBrandy,
  sectionSpanishWine,
  sectionPopularSpanishWine,
  sectionFromHistory,
];

const activeId = ref(0);
const isListOpened = ref(false);

const scrollToSection = (id: number) => {
  activeId.value = id;

  const refValue = sectionRefs[id]?.value;
  const target =
    refValue && '$el' in refValue
      ? (refValue.$el as HTMLElement)
      : (refValue as HTMLElement | null);

  if (target) {
    const top =
      target.getBoundingClientRect().top +
      (isPseudoMobile() ? window.scrollY - 120 : window.scrollY - 100);
    window.scrollTo({ top, behavior: 'smooth' });
  }

  isListOpened.value = false;
};

function toggleList() {
  isListOpened.value = !isListOpened.value;
}
const { b } = useStyle('subdivision');
</script>

<style scoped lang="scss">
$block: 'subdivision';
.#{$block} {
  &__breadcrumbs {
    margin: 20px 0 0 16px;

    @include tablet {
      margin-top: 32px;
    }
  }

  &__wrapper {
    @include small-desktop {
      display: flex;
      justify-content: space-between;
      gap: 40px;
    }
  }

  &__left {
    @include small-desktop {
      max-width: 805px;
      width: 100%;
    }
  }

  &__right {
    display: none;
    @include small-desktop {
      display: block;
      background-color: color(white);
      border-radius: 16px 16px 0 0;
      min-width: 440px;
      position: sticky;
      top: 100px;
      height: max-content;
    }
  }

  &__top-section {
    margin-top: 20px;

    @include small-desktop {
      margin-top: 24px;
    }
  }

  &__text,
  &__text-purple {
    color: color(graphite);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      font-size: 16px;
      letter-spacing: 0.16px;
    }
  }

  &__text-purple {
    color: color(amethyst-purple);
    font-weight: 600;
    cursor: pointer;
  }

  &__image-large {
    margin-top: 12px;
    max-width: 343px;
    height: 250px;
    border-radius: 16px;

    @include small-desktop {
      margin-top: 24px;
      max-width: unset;
      height: 460px;
      width: 100%;
    }
  }

  &__mobile-select {
    position: sticky;
    top: 75px;
    z-index: 10;
    margin-top: 32px;

    @include small-desktop {
      display: none;
    }

    &-text {
      display: flex;
      justify-content: space-between;
      padding: 13px 20px;
      color: color(dark-grey);
      font-size: 14px;
      font-weight: 500;
      line-height: 140%;
      border-radius: 16px;
      background-color: color(light-grey);

      &--without-border-bottom {
        border-radius: 16px 16px 0 0;
      }
    }

    &-list {
      width: 100%;
      position: absolute;
      top: 45px;
      padding: 6px 20px;
      border-top: 1px solid color(grey-line);
      background-color: color(light-grey);
      border-radius: 0 0 16px 16px;
    }

    &-list-item {
      padding: 7px 0;
      color: color(dark-grey);
      font-size: 14px;
      font-weight: 500;
      line-height: 140%;

      &--is-active {
        color: color(amethyst-purple);
      }
    }
  }

  &__arrow-icon {
    transform: rotate(-90deg);
    color: color(dark-violet);
    transition: transform 0.2s;

    &--is-rotated {
      transform: rotate(90deg);
    }
  }

  &__section-title {
    margin: 32px 0 16px 0;
    color: color(dark-violet);
    font-size: 22px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      margin: 50px 0 24px 0;
      font-size: 24px;
    }
  }

  &__drink-with {
    margin: 12px 0 6px 0;
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 600;
    line-height: 120%;

    @include small-desktop {
      margin: 16px 0 8px 0;
      line-height: 140%;
    }
  }

  &__products {
    margin-top: 16px;
    display: flex;

    @include small-desktop {
      margin-top: 24px;
      max-width: 644px;
    }
  }

  &__alcohol-count {
    margin-top: 8px;
    display: flex;
    flex-direction: column;
    gap: 8px;

    @include small-desktop {
      margin-top: 12px;
    }
  }

  &__bottom-text {
    margin-top: 6px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      margin-top: 12px;
      font-size: 16px;
      letter-spacing: 0.16px;
    }
  }

  &__with-margin-top {
    margin-top: 8px;

    @include small-desktop {
      margin-top: 16px;
    }
  }

  &__gallery {
    margin-top: 16px;

    @include small-desktop {
      margin-top: 24px;
    }
  }

  &__gallery-desktop {
    display: none;

    @include small-desktop {
      display: flex;
      gap: 13px;
    }
  }

  &__gallery-mobile {
    @include small-desktop {
      display: none;
    }
  }

  &__gallery-image {
    display: none;

    @include small-desktop {
      display: block;
      max-width: 396px;
      max-height: 500px;
      border-radius: 16px;
    }
  }
  &__drink-types {
    margin-top: 16px;
    display: flex;
    gap: 8px;

    @include small-desktop {
      margin-top: 24px;
      gap: 12px;
    }
  }

  &__notification {
    margin-top: 8px;
    padding: 16px;
    border-radius: 16px;
    background-color: color(light-grey);

    @include small-desktop {
      padding: 24px;
      margin-top: 16px;
    }
  }

  &__sub-title {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 600;
    line-height: 140%;

    @include small-desktop {
      font-size: 16px;
    }
  }

  &__sub-title-margin-top {
    margin-top: 12px;

    @include small-desktop {
      margin-top: 16px;
    }
  }

  &__list {
    margin-top: 6px;
    display: flex;
    flex-direction: column;
    gap: 6px;

    @include small-desktop {
      margin-top: 8px;
      gap: 8px;
    }
  }

  &__gallery-image-small {
    display: none;

    @include small-desktop {
      display: block;
      width: 397px;
      height: 275px;
      border-radius: 16px;
    }
  }

  &__users-feedback {
    margin-top: 12px;
    padding: 16px;
    border-radius: 16px;
    background-color: color(light-grey);
    display: flex;
    flex-direction: column;
    gap: 12px;

    @include small-desktop {
      margin-top: 20px;
      gap: 16px;
    }
  }

  &__top {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  &__user-info {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  &__user-name {
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 600;
    line-height: 120%;

    @include small-desktop {
      font-size: 18px;
      line-height: 140%;
    }
  }

  &__user-profession {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      font-size: 16px;
      letter-spacing: 0.16px;
    }
  }

  &__image-container {
    width: 64px;
    height: 64px;
    border-radius: 40px;
    overflow: hidden;
  }

  &__user-image {
    width: 100%;
    height: 100%;
  }

  &__suggested,
  &__other-articles {
    margin-top: 40px;

    @include small-desktop {
      margin-top: 80px;
    }
  }
}
</style>
