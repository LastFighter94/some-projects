import { RouteLocationRaw } from 'vue-router';
import cloneDeep from 'lodash/cloneDeep';
import {
  IHeaderCatalogNavigations,
  MenuItem,
} from '@/features/header/catalog/model.ts';
import { routerPath } from '@/router';
import { THEME } from '@/shared/lib/theme';
import { IconName } from '@/shared/ui/icon';

// скрипт для 366
// const data = [];
// const elements = document.querySelectorAll('.js-catalog-menu__box');
// elements.forEach((el) => {
//   const title = el.querySelector('.js-menu__item__title a');
//   const links = el.querySelectorAll('.c-catalog-body__sub a');
//
//   const clearLink = (link) => {
//     return link.replace('/c/', '').replace(/\//g, '');
//   };
//
//   if (!title) {
//     return;
//   }
//
//   // console.log(title.innerHTML, title.getAttribute('href'));
//
//   const items = [];
//
//   links.forEach((link) => {
//     // console.log('link', link);
//
//     if (link.innerHTML) {
//       items.push({
//         name: link.innerHTML,
//         link: clearLink(link.getAttribute('href')),
//       });
//     }
//   });
//
//   data.push({
//     name: title.innerHTML,
//     link: clearLink(title.getAttribute('href')),
//     items,
//   });
// });

// скрипт для гз
// const data = [];
// const elements = document.querySelectorAll('.js-catalog-menu__box');
// elements.forEach((el) => {
//   const title = el.querySelector('.js-menu__item__title a');
//   const blocks = el.querySelectorAll('.-items__item');
//   const items = [];
//
//   const clearLink = (link) => {
//     return link.replace('/category/', '').replace(/\//g, '');
//   };
//
//   if (!title) {
//     return;
//   }
//
//   // бегаем по каждому блоку и собираем ссылки
//   blocks.forEach((block) => {
//     const spanElements = block.querySelectorAll('span');
//
//     let blockName = '';
//     let bockLink = '';
//     const blockItems = [];
//
//     spanElements.forEach((span) => {
//       const linkEl = span.querySelector('a');
//
//       if (!linkEl) {
//         return;
//       }
//
//       if (span.classList.contains('-items__item-title')) {
//         blockName = linkEl.innerHTML;
//         bockLink = clearLink(linkEl.getAttribute('href'));
//       } else {
//         blockItems.push({
//           name: linkEl.innerHTML,
//           link: clearLink(linkEl.getAttribute('href')),
//         });
//       }
//     });
//
//     if (blockName) {
//       items.push({
//         name: blockName,
//         link: bockLink,
//         items: blockItems,
//       });
//     } else {
//       blockItems.forEach((blockItem) => {
//         items.push(blockItem);
//       });
//     }
//   });
//
//   data.push({
//     name: title.innerHTML,
//     link: clearLink(title.getAttribute('href')),
//     items,
//   });
// });

const menuItemsGZ = [
  {
    name: 'Выгодно',
    link: 'search-with-promotions',
    items: [],
  },
  {
    name: 'Лекарства',
    link: 'lekarstva',
    items: [
      {
        name: 'Органы и системы',
        link: 'organy-i-sistemy',
        items: [
          { name: 'Дерматология', link: 'dermatologiya' },
          {
            name: 'Мочевыделительная система',
            link: 'zdorove-mochevydelitelnoj-sistemy',
          },
          { name: 'Печень', link: 'zashhita-pecheni' },
          { name: 'Кровь', link: 'preparaty-dlya-lecheniya-zabolevanij-krovi' },
          { name: 'Зрение (офтальмологические)', link: 'dlja-zrenija' },
          { name: 'Нервная система', link: 'zdorove-nervnoj-sistemy' },
          { name: 'Сердце и сосуды', link: 'zdorove-serdca-i-sosudov' },
          {
            name: 'Желудочно-кишечный тракт',
            link: 'zdorove-sistemy-pishhevarenija',
          },
          {
            name: 'Опорно-двигательный аппарат',
            link: 'opornodvigatelnyj-apparat',
          },
          { name: 'Мужское здоровье', link: 'muzhskoe-zdorove' },
          { name: 'Женское здоровье', link: 'zhenskoe-zdorove' },
          { name: 'Иммунитет', link: 'povyshenie-immuniteta' },
        ],
      },
      {
        name: 'Болезни',
        link: 'bolezni',
        items: [
          {
            name: 'Средства для лечения бронхиальной астмы',
            link: 'sredstva-dlja-lechenija-bronkhialnoj-astmy',
          },
          { name: 'Вредные привычки', link: 'ot-vrednykh-privychek' },
          { name: 'Аллергия', link: 'protivoallergicheskie' },
          { name: 'Диабет', link: 'sredstva-ot-diabeta' },
          { name: 'Грибок', link: 'protivogribkovye' },
          { name: 'Геморрой', link: 'protivogemorroidalnye' },
          { name: 'Простуда и грипп', link: 'profilaktika-i-lechenie-orvi' },
          { name: 'Похудение (лишний вес)', link: 'sredstva-dlya-pohudeniya' },
        ],
      },
      {
        name: 'Препараты',
        link: 'preparaty',
        items: [
          {
            name: 'Препараты для анестезии, реанимации',
            link: 'preparaty-dlja-anestezii-reanimacii',
          },
          {
            name: 'Средства для лечения полости рта',
            link: 'sredstva-dlja-lechenija-polosti-rta',
          },
          { name: 'Противоопухолевые (онкология)', link: 'protivoopukholevye' },
          {
            name: 'Противопаразитарные средства',
            link: 'protivoparazitarnye-sredstva',
          },
          {
            name: 'Регуляция обмена веществ',
            link: 'reguljacija-obmena-veshhestv',
          },
          {
            name: 'Лекарства для терапии эндокринных заболеваний',
            link: 'lekarstva-dlja-terapii-endokrinnykh-zabolevanij',
          },
          {
            name: 'Спазмолитические средства',
            link: 'spazmoliticheskie-sredstva',
          },
          { name: 'Вакцины', link: 'vakciny' },
          {
            name: 'Иммуноглобулины, сыворотки',
            link: 'immunoglobuliny-syvorotki',
          },
          { name: 'Антибиотики', link: 'antibiotiki' },
          {
            name: 'Плазмозамещающие средства',
            link: 'plazmozameshhajushhie-sredstva',
          },
          { name: 'Ушные капли, фитосвечи', link: 'ushnye-kapli-fitosvechi' },
          { name: 'Средства от укачивания', link: 'sredstva-ot-ukachivanija' },
          { name: 'Бактериофаги', link: 'bakteriofagi' },
        ],
      },
    ],
  },
  {
    name: 'Витамины и БАД',
    link: 'vitaminy-mineraly-bad',
    items: [
      { name: 'Аминокислоты', link: 'aminokisloty' },
      { name: 'Антиоксиданты', link: 'antioksidanty' },
      { name: 'Витамины А и E', link: 'vitaminy-a-i-e' },
      { name: 'Витамин B', link: 'vitamin-b' },
      { name: 'Витамин С', link: 'vitamin-s' },
      { name: 'Витамин D', link: 'vitaminy-d' },
      { name: 'Витамины в ампулах', link: 'vitaminy-v-ampulah' },
      { name: 'Витамины для глаз', link: 'vitaminy-dlya-glaz' },
      { name: 'Витамины для женщин', link: 'vitaminy-dlya-zhenshchin' },
      { name: 'Витамины для мужчин', link: 'vitaminy-dlya-muzhchin' },
      { name: 'Витамины с железом', link: 'vitaminy-s-zhelezom' },
      { name: 'Витамины с кальцием', link: 'vitaminy-s-kalciem' },
      { name: 'Витамины с магнием', link: 'vitaminy-s-magniem' },
      { name: 'Витамины с селеном', link: 'vitaminy-s-selenom' },
      { name: 'Витамины с цинком', link: 'vitaminy-s-cinkom' },
      { name: 'Вредные привычки', link: 'vitaminy-vrednye-privychki' },
      {
        name: 'Для беременных и кормящих',
        link: 'vitaminy-dlya-beremennyh-i-kormyashchih',
      },
      { name: 'Для детей', link: 'vitaminy-dlya-detej' },
      { name: 'Для иммунитета', link: 'vitaminy-dlya-immuniteta' },
      { name: 'Для кожи, волос', link: 'vitaminy-dlya-kozhi-volos' },
      {
        name: 'Для местного применения',
        link: 'vitaminy-dlya-mestnogo-primeneniya',
      },
      { name: 'Для нервной системы', link: 'vitaminy-dlya-nervnoj-sistemy' },
      {
        name: 'Для очищения организма',
        link: 'vitaminy-dlya-ochishcheniya-organizma',
      },
      { name: 'Для памяти', link: 'vitaminy-dlya-pamyati' },
      { name: 'Для печени', link: 'vitaminy-dlya-pecheni' },
      { name: 'Для пищеварения', link: 'vitaminy-dlya-pishchevareniya' },
      { name: 'Для почек', link: 'vitaminy-dlya-pochek' },
      { name: 'Для сердца и сосудов', link: 'vitaminy-dlya-serdca-i-sosudov' },
      { name: 'Для суставов', link: 'vitaminy-dlya-sustavov' },
      { name: 'Климакс', link: 'vitaminy-klimaks' },
      { name: 'Коррекция веса', link: 'vitaminy-korrekciya-vesa' },
      { name: 'Пивные дрожжи', link: 'pivnye-drozhzhi' },
      { name: 'Поливитаминные комплексы', link: 'polivitaminnye-kompleksy' },
      { name: 'При простуде', link: 'vitaminy-pri-prostude' },
      { name: 'Пробиотики', link: 'probiotiki' },
      { name: 'Рыбий жир и Омега 3', link: 'rybij-zhir-i-omega-3' },
      { name: 'Сахарный диабет', link: 'vitaminy-saharnyj-diabet' },
      { name: 'Тонизирующие', link: 'vitaminy-toniziruyushchie' },
      { name: 'L-карнитин', link: 'l-karnitin' },
    ],
  },
  {
    name: 'Дермакосметика',
    link: 'dermakosmetika',
    items: [
      { name: 'Уход за лицом ', link: 'dermaykhod-za-licom' },
      { name: 'Уход за телом ', link: 'dermaykhod-za-telom' },
      { name: 'Уход за волосами', link: 'dermaykhod-za-volosami' },
      { name: 'Детям', link: 'detjam' },
      { name: 'Защита от солнца', link: 'dermazashhita-ot-solnca' },
      { name: 'Мужчинам', link: 'muzhchinam' },
      { name: 'Наборы', link: 'derma-nabory' },
      { name: 'Акне', link: 'dermanaznachenieakne' },
      {
        name: 'Аллергия и покраснения',
        link: 'dermanaznachenieallergija-i-pokrasnenie',
      },
      { name: 'Антивозраст', link: 'dermanaznachenieantivozrast' },
      { name: 'Атопия', link: 'dermanaznachenieatopija' },
      { name: 'Пигментация', link: 'dermanaznacheniepigmentacija' },
      { name: 'Псориаз', link: 'dermanaznacheniepsoriaz' },
      {
        name: 'Заживление и восстановление',
        link: 'dermanaznacheniezazhivlenie-i-vosstanovlenie',
      },
      { name: 'Перхоть ', link: 'dermanaznachenieperkhot' },
      { name: 'Выпадение волос', link: 'dermanaznachenievypadenie-volos' },
    ],
  },
  {
    name: 'Косметика',
    link: 'Kosmetika',
    items: [
      {
        name: 'Уход за лицом',
        link: 'ukhod-za-licom',
        items: [
          {
            name: 'Удаление пигментации, осветление',
            link: 'udalenie-pigmentacii-osvetlenie',
          },
          { name: 'Спонжи и губки', link: 'sponzhi-i-gubki' },
          { name: 'Антивозрастной уход', link: 'antivozrastnoj-ukhod' },
          {
            name: 'Косметика для макияжа лица',
            link: 'kosmetika-dlja-makijazha-lica',
          },
          {
            name: 'Уход за жирной и проблемной кожей',
            link: 'dlja-problemnoj-kozhi',
          },
          { name: 'Очищение', link: 'ochishhenie-lica' },
          {
            name: 'Уход за чувствительной кожей (покраснения)',
            link: 'ukhod-za-chuvstvitelnoj-kozhej-pokrasnenija',
          },
          {
            name: 'Наборы по уходу за кожей лица',
            link: 'nabory-po-ukhodu-za-kozhej-lica',
          },
          {
            name: 'Аппаратная косметология',
            link: 'apparatnaja-kosmetologija',
          },
          { name: 'Кожа вокруг глаз', link: 'kozha-vokrug-glaz' },
          { name: 'Гигиенические помады', link: 'gigienicheskie-pomady' },
        ],
      },
      {
        name: 'Уход за волосами',
        link: 'ukhod-za-volosami',
        items: [
          { name: 'Лечение перхоти', link: 'lechenie-perkhoti' },
          {
            name: 'Уход за жирными волосами',
            link: 'ukhod-za-zhirnymi-volosami',
          },
          {
            name: 'Для тонких, поврежденных волос',
            link: 'dlja-tonkikh-povrezhdennykh-volos',
          },
          { name: 'От выпадения', link: 'ot-vypadenija' },
          { name: 'Для окрашеных волос', link: 'dlja-okrashenykh-volos' },
          {
            name: 'Расчёсывание и укладка волос',
            link: 'raschjosyvanie-i-ukladka-volos',
          },
          {
            name: 'Уход за сухими и нормальными волосами',
            link: 'ukhod-za-sukhimi-i-normalnymi-volosami',
          },
        ],
      },
      {
        name: 'Уход за телом',
        link: 'ukhod-za-kozhej',
        items: [
          { name: 'Очищение', link: 'ochishhenie' },
          { name: 'Дополнительный уход', link: 'dopolnitelnyj-ukhod' },
          { name: 'Всё для массажа', link: 'vsjo-dlja-massazha' },
          { name: 'Охлаждение', link: 'okhlazhdenie' },
          { name: 'Питание и увлажнение', link: 'pitanie-i-uvlazhnenie' },
          { name: 'Заживление', link: 'zazhivlenie' },
        ],
      },
      {
        name: 'Уход за руками',
        link: 'ukhod-za-rukami',
        items: [
          { name: 'Средства для кутикулы', link: 'sredstva-dlja-kutikuly' },
          {
            name: 'Увлажнение и питание кожи рук',
            link: 'uvlazhnenie-i-pitanie-kozhi-ruk',
          },
          { name: 'Приборы для маникюра', link: 'pribory-dlja-manikjura' },
          {
            name: 'Восстановление и укрепление ногтей',
            link: 'vosstanovlenie-i-ukreplenie-nogtej',
          },
          {
            name: 'Аксессуары для маникюра',
            link: 'aksessuary-dlja-manikjura',
          },
          { name: 'Снятие лака', link: 'snjatie-laka' },
        ],
      },
      {
        name: 'Мужская косметика',
        link: 'muzhskaja-kosmetika',
        items: [
          { name: 'Уход за телом', link: 'ukhod-za-telom' },
          { name: 'Уход за лицом', link: 'muj-ukhod-za-licom' },
          { name: 'Всё для бритья', link: 'vsjo-dlja-britja' },
          { name: 'Уход за руками', link: 'muj-ukhod-za-rukami' },
          {
            name: 'Облысение у мужчин',
            link: 'sredstva-ot-oblyseniya-u-muzhchin',
          },
        ],
      },
      {
        name: 'Солнцезащитные средства',
        link: 'solncezashhitnye-sredstva',
        items: [
          { name: 'Автозагар', link: 'avtozagar' },
          { name: 'После загара', link: 'posle-zagara' },
          { name: 'Защита от солнца', link: 'zashhita-ot-solnca' },
        ],
      },
      {
        name: 'Подарочные наборы',
        link: 'podarochnye-nabory',
        items: [
          {
            name: 'Подарочные наборы косметики',
            link: 'podarochnye-nabory-kosmetiki',
          },
        ],
      },
      {
        name: 'Ароматерапия',
        link: 'aromaterapija',
        items: [
          { name: 'Аромамасла', link: 'aromamasla' },
          { name: 'Косметические масла', link: 'kosmeticheskie-masla' },
          { name: 'Аромалампы', link: 'aromalampy' },
          { name: 'Ароматизаторы воздуха', link: 'aromatizatory-vozdukha' },
        ],
      },
      {
        name: 'Реппеленты',
        link: 'reppelenty',
        items: [
          {
            name: 'Средства после укусов насекомых',
            link: 'sredstva-posle-ukusov-nasekomykh',
          },
          {
            name: 'Средства от укусов насекомых',
            link: 'sredstva-ot-ukusov-nasekomykh',
          },
          { name: 'Фумигаторы', link: 'fumigatory' },
        ],
      },
    ],
  },
  {
    name: 'Гигиена',
    link: 'gigiena',
    items: [
      {
        name: 'Стоматологические средства',
        link: 'stomatologicheskie-sredstva',
        items: [
          {
            name: 'Электрические зубные щетки и насадки, ирригаторы',
            link: 'irrigatory-elektricheskie-zubnye-shchetki-i-nasadki',
          },
          { name: 'Отбеливание зубов', link: 'otbelivanie-zubov' },
          { name: 'Освежители полости рта', link: 'osvezhiteli-polosti-rta' },
          {
            name: 'Межзубное пространство (нити, ершики)',
            link: 'zubnye-niti-i-ershiki',
          },
          { name: 'Зубные щетки', link: 'zubnye-shchetki' },
          { name: 'Зубные пасты и порошки', link: 'zubnye-pasty-i-poroshki' },
          {
            name: 'Гель для зубов (укрепление эмали)',
            link: 'gel-dlja-zubov-ukreplenie-emali',
          },
          { name: 'Прочее', link: 'prochee' },
          { name: 'Уход за протезами', link: 'ukhod-za-protezami' },
          { name: 'При воспалении дёсен', link: 'pri-vospalenii-djosen' },
          { name: 'Зубочистки', link: 'zubochistki' },
          {
            name: 'Скребок для чистки языка',
            link: 'skrebok-dlja-chistki-jazyka',
          },
          {
            name: 'Ополаскиватели для полости рта',
            link: 'opolaskivateli-dlya-polosti-rta',
          },
        ],
      },
      {
        name: 'Антибактериальные средства',
        link: 'antibakterialnye-sredstva',
        items: [
          { name: 'Гель и спрей', link: 'gel-i-sprej' },
          {
            name: 'Антибактериальные салфетки',
            link: 'antibakterialnye-salfetki',
          },
        ],
      },
      {
        name: 'Женская гигиена',
        link: 'zhenskaja-gigiena',
        items: [
          {
            name: 'Мыло для интимной гигиены',
            link: 'mylo-dlya-intimnoj-gigieny',
          },
          { name: 'Тампоны', link: 'tampony' },
          { name: 'Средства для депиляции', link: 'sredstva-dlya-depilyacii' },
          { name: 'Впитывающие средства', link: 'prokladki' },
          {
            name: 'Дополнительный уход',
            link: 'jen-gigiena-dopolnitelnyj-ukhod',
          },
          { name: 'Уход при недержании', link: 'ukhod-pri-nederzhanii' },
        ],
      },
      {
        name: 'Ватные и бумажные изделия',
        link: 'vatnye-i-bumazhnye-izdelija',
        items: [{ name: 'Ватные диски 120 шт', link: 'vatnye-diski-120-sht' }],
      },
      {
        name: 'Гигиена и уход за ушами',
        link: 'gigiena-i-ukhod-za-ushami',
        items: [
          {
            name: 'Средства для удаления серных пробок',
            link: 'sredstva-dlja-udalenija-sernykh-probok',
          },
        ],
      },
      {
        name: 'Влажные салфетки',
        link: 'vlazhnye-salfetki',
        items: [
          {
            name: 'Влажная туалетная бумага',
            link: 'vlazhnaja-tualetnaja-bumaga',
          },
        ],
      },
      {
        name: 'Дезодоранты и антиперсперанты',
        link: 'dezodoranty-i-antipersperanty',
        items: [],
      },
    ],
  },
  {
    name: 'Медицинские изделия',
    link: 'medicinskaja-tekhnika-i-predmety-ukhoda',
    items: [
      { name: 'Перевязочные материалы', link: 'perevjazochnye-materialy' },
      { name: 'Предметы ухода', link: 'predmety-ukhoda' },
      { name: 'Шприцы и иглы', link: 'shpricy-i-igly' },
      { name: 'Спиртовые салфетки', link: 'spirtovye-salfetki' },
      { name: 'Спринцовки', link: 'sprincovki' },
      { name: 'Медицинские перчатки', link: 'medicinskie-perchatki' },
      { name: 'Беруши', link: 'berushi' },
      { name: 'Контейнеры для анализов', link: 'kontejnery-dlya-analizov' },
      { name: 'Прочее', link: 'prochie-medicinskie-izdeliya' },
    ],
  },
  {
    name: 'Медицинские приборы',
    link: 'medicinskaya-tehnika-pribory',
    items: [
      { name: 'Глюкометры', link: 'gljukometry' },
      { name: 'Ингаляторы', link: 'ingaljatory' },
      { name: 'Тонометры', link: 'tonometry' },
      { name: 'Термометры', link: 'termometry' },
      { name: 'Прочее', link: 'prochaya-medicinskaya-tehnika' },
      { name: 'Массаж и релаксация', link: 'massazh-i-relaksacija' },
    ],
  },
  {
    name: 'Контактные линзы',
    link: 'landing-kontaktnye-linzi',
  },
  {
    name: 'Мама и малыш',
    link: 'vse-dlja-mamy-i-malysha',
    items: [
      {
        name: 'Все для малышей',
        link: 'vse-dlja-malyshej',
        items: [
          { name: 'Витамины для детей', link: 'vitaminy-dlja-detej' },
          { name: 'Средства по уходу', link: 'sredstva-po-uhodu' },
          {
            name: 'Средства для гигиены малыша и детская косметика',
            link: 'sredstva-dlya-gigieny-malysha-i-detskaya-kosmetika',
          },
          { name: 'Питание и кормление', link: 'pitanie-i-kormlenie' },
          { name: 'Игрушки', link: 'igrushki' },
          {
            name: 'Прочие товары для детей',
            link: 'prochie-tovary-dlya-detej',
          },
        ],
      },
      {
        name: 'Все для мамы',
        link: 'vse-dlja-mamy',
        items: [
          { name: 'Витамины для мамы', link: 'vitaminy-dlja-mamy' },
          {
            name: 'Белье для беременных и кормящих',
            link: 'bele-dlya-beremennyh-i-kormyashchih',
          },
          {
            name: 'Беременным и кормящим мамам',
            link: 'beremennym-i-kormyashchim-mamam',
          },
          {
            name: 'Косметика для беременных и кормящих',
            link: 'kosmetika-dlya-beremennyh-i-kormyashchih',
          },
          {
            name: 'Прочие товары для беременных и кормящих',
            link: 'prochie-tovary-dlya-beremennyh-i-kormyashchih',
          },
        ],
      },
    ],
  },
  {
    name: 'Ортопедия',
    link: 'ortopedicheskie-tovary',
    items: [
      {
        name: 'Бандажи, пояса, корсеты',
        link: 'bandazhi-poyasa-korsety-nakolenniki',
        items: [
          { name: 'Корсеты', link: 'korsety' },
          { name: 'Наколенники', link: 'nakolenniki' },
          { name: 'Бандаж на голеностоп', link: 'bandazh-na-golenostop' },
          {
            name: 'Бандаж на лучезапястный сустав',
            link: 'bandazh-na-luchezapyastnyj-sustav',
          },
          { name: 'Шейный бандаж', link: 'shejnyj-bandazh' },
        ],
      },
      {
        name: 'Ортопедические товары для стоп',
        link: 'ortopedicheskie-tovary-dlya-stop',
        items: [
          { name: 'Прочие вкладыши в обувь', link: 'prochie-vkladyshi-v-obuv' },
          { name: 'Ортопедические стельки', link: 'ortopedicheskie-stelki' },
        ],
      },
      {
        name: 'Товары для восстановления',
        link: 'tovary-dlja-vosstanovlenija',
        items: [
          { name: 'Костыли', link: 'kostyli' },
          { name: 'Трости', link: 'trosti' },
        ],
      },
      { name: 'Компрессионное белье', link: 'kompressionnoe-bele', items: [] },
      { name: 'Мячи и Тренажеры', link: 'mjachi-i-trenazhery', items: [] },
      { name: 'Подушки', link: 'podushki', items: [] },
      { name: 'Трикотажные изделия', link: 'trikotazhnye-izdelija', items: [] },
      {
        name: 'Согревающие изделия',
        link: 'sogrevayushchie-izdeliya',
        items: [],
      },
      {
        name: 'Прочие ортопедические товары',
        link: 'prochie-ortopedicheskie-tovary',
        items: [],
      },
    ],
  },
  {
    name: 'Питание',
    link: 'pitanie',
    items: [
      { name: 'Спортивное питание', link: 'sportivnoe-pitanie' },
      { name: 'Для похудения', link: 'dlja-pokhudenija' },
      { name: 'Продукты для диабетиков', link: 'produkty-dlya-diabetikov' },
      { name: 'Вода и соки', link: 'voda-i-soki' },
      { name: 'Чаи', link: 'chai' },
      { name: 'Батончики, мюсли, конфеты', link: 'batonchiki-myusli-konfety' },
    ],
  },
  {
    name: 'Травы и бальзамы',
    link: 'travy-i-balzamy',
    items: [
      { name: 'Лечебные чаи', link: 'travy-i-chai' },
      { name: 'Травы и сборы', link: 'travy-i-sbory' },
      { name: 'Детские чаи', link: 'detskie-chai' },
      { name: 'Растительные сиропы', link: 'rastitelnye-siropy' },
      { name: 'Травяные чаи', link: 'travjanye-chai' },
    ],
  },
  {
    name: 'Интим',
    link: 'zdorovye-otnoshenija',
    items: [
      { name: 'Контрацептивы', link: 'kontraceptivy' },
      { name: 'Смазки', link: 'lubrikanty-i-smazki' },
    ],
  },
  { name: 'Гомеопатия', link: 'gomeopatiya', items: [] },
  {
    name: 'Аптечки',
    link: 'aptechki',
    items: [
      { name: 'Аптечка первой помощи', link: 'aptechka-pervoj-pomoshhi' },
      { name: 'Аптечка от простуды', link: 'aptechka-ot-prostudy' },
      { name: 'Детская аптечка', link: 'detskaja-aptechka' },
      { name: 'Аптечка при отравлении', link: 'aptechka-ot-otravlenij' },
      { name: 'Аптечка в путешествие', link: 'aptechka-v-puteshestvie' },
      { name: 'Аптечка от аллергии', link: 'aptechka-ot-allergii' },
      {
        name: 'Аптечка для активной зимы',
        link: 'aptechka-dlja-aktivnoj-zimy',
      },
      { name: 'Новогодняя аптечка', link: 'novogodnjaja-aptechka' },
    ],
  },
];
const menuItems366 = [
  {
    name: 'Выгодно',
    link: 'search-with-promotions',
    items: [],
  },
  {
    name: 'Лекарства',
    link: 'lekarstva',
    items: [
      { name: 'Аллергия', link: 'allergija' },
      { name: 'Акушерство и гинекология', link: 'akusherstvo-i-ginekologija' },
      { name: 'Диабет', link: 'diabet' },
      {
        name: 'Инфекционные и вирусные заболевания',
        link: 'infekcionnye-i-virusnye-zabolevanija',
      },
      { name: 'Дыхательная система', link: 'dykhatelnaja-sistema' },
      { name: 'Грипп и простуда', link: 'gripp-i-prostuda' },
      {
        name: 'Противовоспалительные и обезболивающие средства',
        link: 'protivovospalitelnye-i-obezbolivajushhie-sredstva',
      },
      {
        name: 'Опорно-двигательный аппарат',
        link: 'opornodvigatelnyj-apparat',
      },
      {
        name: 'Желудочно-кишечный тракт и печень',
        link: 'zheludochnokishechnyj-trakt-i-pechen',
      },
      { name: 'Заболевания крови', link: 'zabolevanija-krovi' },
      {
        name: 'Сердечно-сосудистая система',
        link: 'serdechnososudistaja-sistema',
      },
      {
        name: 'Неврологические и психические заболевания',
        link: 'nevrologicheskie-i-psikhicheskie-zabolevanija',
      },
      {
        name: 'Мочеполовая система и почки',
        link: 'mochepolovaja-sistema-i-pochki',
      },
      { name: 'Эндокринные заболевания', link: 'endokrinnykh-zabolevanij' },
      {
        name: 'Дерматологические заболевания',
        link: 'dermatologicheskie-zabolevanija',
      },
      {
        name: 'Онкологические заболевания',
        link: 'onkologicheskie-zabolevanija',
      },
      { name: 'Лечение геморроя', link: 'lechenie-gemorroja' },
      {
        name: 'Алкоголизм, наркомания, табакокурение',
        link: 'alkogolizm-narkomanija-tabakokurenie',
      },
      { name: 'Венотоники', link: 'venotoniki' },
      { name: 'Глазные и ушные капли', link: 'glaznye-i-ushnye-kapli' },
      { name: 'Лекарственные травы', link: 'lekarstvennye-travy' },
      {
        name: 'Противопаразитарные средства',
        link: 'protivoparazitarnye-sredstva',
      },
      { name: 'Иммунитет', link: 'immunitet' },
      { name: 'Гомеопатия', link: 'gomeopatija' },
      { name: 'Обмен веществ', link: 'obmen-veshhestv' },
      {
        name: 'Препараты для анестезии, реанимации, трансфузий',
        link: 'preparaty-dlja-anestezii-reanimacii-transfuzij',
      },
    ],
  },
  {
    name: 'Болезни',
    link: 'bolezni',
    items: [
      { name: 'Препараты от ветрянки', link: 'preparaty-ot-vetrjanki' },
      { name: 'Лекарства от гипергидроза', link: 'lekarstva-ot-gipergidroza' },
      {
        name: 'Лекарства от аденомы простаты',
        link: 'lekarstva-ot-adenomy-prostaty',
      },
      {
        name: 'Лекарства при гарднереллезе',
        link: 'lekarstva-pri-gardnerelleze',
      },
      {
        name: 'Препараты для лечения варикоза вен',
        link: 'preparaty-dlja-lechenija-varikoza-ven',
      },
      {
        name: 'Лекарства от головокружения',
        link: 'lekarstva-ot-golovokruzhenija',
      },
      {
        name: 'Лекарства для лечения коклюша',
        link: 'lekarstva-dlja-lechenija-kokljusha',
      },
      {
        name: 'Лекарства для лечения ларингита',
        link: 'lekarstva-dlja-lechenija-laringita',
      },
      {
        name: 'Препараты при нарушении памяти',
        link: 'preparaty-pri-narushenii-pamjati',
      },
      {
        name: 'Средства для лечения неврозов',
        link: 'sredstva-dlja-lechenija-nevrozov',
      },
      {
        name: 'Лекарства от недержания мочи у женщин',
        link: 'lekarstva-ot-nederzhanija-mochi-u-zhenshhin',
      },
      {
        name: 'Препараты при повышенной утомляемости',
        link: 'preparaty-pri-povyshennoj-utomljaemosti',
      },
      {
        name: 'Лекарства для лечения остеохондроза',
        link: 'lekarstva-dlja-lechenija-osteokhondroza',
      },
      { name: 'Препараты от педикулеза', link: 'preparaty-ot-pedikuleza' },
      { name: 'Лекарства от пневмонии', link: 'lekarstva-ot-pnevmonii' },
      { name: 'Лекарства от подагры', link: 'lekarstva-ot-podagry' },
      { name: 'Средства от пролежней', link: 'sredstva-ot-prolezhnej' },
      {
        name: 'Препараты при почечной колике',
        link: 'preparaty-pri-pochechnoj-kolike',
      },
      { name: 'Лекарства от простатита', link: 'lekarstva-ot-prostatita' },
      {
        name: 'Средства для лечения растяжения связок',
        link: 'sredstva-dlja-lechenija-rastjazhenija-svjazok',
      },
      {
        name: 'Средства для удаления серных пробок',
        link: 'sredstva-dlja-udalenija-sernykh-probok',
      },
      { name: 'Лекарства от стоматита', link: 'lekarstva-ot-stomatita' },
      {
        name: 'Препараты для лечения тахикардии',
        link: 'preparaty-dlja-lechenija-takhikardii',
      },
      {
        name: 'Препараты для лечения стенокардии',
        link: 'preparaty-dlja-lechenija-stenokardii',
      },
      { name: 'Лекарства от тонзиллита', link: 'lekarstva-ot-tonzillita' },
      { name: 'Лекарства от фарингита', link: 'lekarstva-ot-faringita' },
      { name: 'Лекарства от холецистита', link: 'lekarstva-ot-kholecistita' },
      {
        name: 'Препараты для лечения цистита',
        link: 'preparaty-dlja-lechenija-cistita',
      },
      {
        name: 'Препараты для лечения фурункулеза',
        link: 'preparaty-dlja-lechenija-furunkuleza',
      },
      {
        name: 'Препараты от синяков и гематом',
        link: 'preparaty-ot-sinjakov-i-gematom',
      },
      {
        name: 'Препараты повышающие либидо',
        link: 'preparaty-povyshajushhie-libido',
      },
      {
        name: 'Препараты для лечения витилиго',
        link: 'preparaty-dlja-lechenija-vitiligo',
      },
      { name: 'Препараты от гонореи', link: 'preparaty-ot-gonorei' },
      { name: 'Лекарства от бруцеллеза', link: 'lekarstva-ot-brucelleza' },
      { name: 'Препараты от гайморита', link: 'preparaty-ot-gajmorita' },
      {
        name: 'Препараты для лечения купероза',
        link: 'preparaty-dlja-lechenija-kuperoza',
      },
      {
        name: 'Лекарства от недержания мочи у мужчин',
        link: 'lekarstva-ot-nederzhanija-mochi-u-muzhchin',
      },
      {
        name: 'Препараты для лечения ониходистрофии',
        link: 'preparaty-dlja-lechenija-onikhodistrofii',
      },
      { name: 'Препараты от остеопороза', link: 'preparaty-ot-osteoporoza' },
      { name: 'Лекарства от пародонтита', link: 'lekarstva-ot-parodontita' },
      { name: 'Препараты от флюса', link: 'preparaty-ot-fljusa' },
      {
        name: 'Средства при повышенной чувствительности зубов',
        link: 'sredstva-pri-povyshennoj-chuvstvitelnosti-zubov',
      },
      { name: 'Лекарства от пародонтоза', link: 'lekarstva-ot-parodontoza' },
      {
        name: 'Препараты для лечения розацеа',
        link: 'preparaty-dlja-lechenija-rozacea',
      },
      {
        name: 'Препараты для снятия спазма аккомодации',
        link: 'preparaty-dlja-snjatija-spazma-akkomodacii',
      },
      { name: 'Препараты от храпа', link: 'preparaty-ot-khrapa' },
      { name: 'Препараты от чесотки', link: 'preparaty-ot-chesotki' },
      {
        name: 'Препараты для лечения эректильной дисфункции',
        link: 'preparaty-dlja-lechenija-erektilnoj-disfunkcii',
      },
      {
        name: 'Препараты для лечения рубцов и шрамов',
        link: 'preparaty-dlja-lechenija-rubcov-i-shramov',
      },
    ],
  },
  {
    name: 'Витамины и БАДы',
    link: 'vitaminy-i-bady',
    items: [
      { name: 'БАД', link: 'bad' },
      { name: 'Витамины для глаз', link: 'vitaminy-dlja-glaz' },
      {
        name: 'Витамины для активного образа жизни',
        link: 'vitaminy-dlja-aktivnogo-obraza-zhizni',
      },
      {
        name: 'Витамины для детей и подростков',
        link: 'vitaminy-dlja-detej-i-podrostkov',
      },
      {
        name: 'Витамины для волос, кожи, ногтей',
        link: 'vitaminy-dlja-volos-kozhi-nogtej',
      },
      { name: 'Витамины для мужчин', link: 'vitaminy-dlja-muzhchin' },
      {
        name: 'Витамины для пожилых людей',
        link: 'vitaminy-dlja-pozhilykh-ljudej',
      },
      {
        name: 'Витамины и витаминоподобные средства',
        link: 'vitaminy-i-vitaminopodobnye-sredstva',
      },
      { name: 'Витамины источник Магния', link: 'vitaminy-istochnik-magnija' },
      {
        name: 'Макро- и микроэлементы в комбинациях',
        link: 'makro-i-mikroelementy-v-kombinacijakh',
      },
      { name: 'Витамины для иммунитета', link: 'vitaminy-dlja-immuniteta' },
      { name: 'Рыбий жир и омега-3', link: 'rybij-zhir-i-omega3' },
    ],
  },
  {
    name: 'Косметика',
    link: 'kosmetika',
    items: [
      {
        name: 'Косметические и аромамасла',
        link: 'kosmeticheskie-i-aromomasla',
      },
      { name: 'Лечебная косметика', link: 'lechebnaja-kosmetika' },
      { name: 'Мужская косметика', link: 'muzhskaja-kosmetika' },
      { name: 'Подарочные наборы', link: 'podarochnye-nabory-kosmetika' },
      { name: 'Солнцезащитный уход', link: 'solncezashhitnyj-ukhod' },
      { name: 'Уход за волосами', link: 'ukhod-za-volosami' },
      { name: 'Уход за лицом', link: 'ukhod-za-licom' },
      { name: 'Уход за ногами', link: 'ukhod-za-nogami' },
      { name: 'Уход за руками и ногтями', link: 'ukhod-za-rukami-i-nogtjami' },
      { name: 'Уход за телом', link: 'ukhod-za-telom' },
    ],
  },
  {
    name: 'Дермакосметика',
    link: 'dermakosmetika',
    items: [
      { name: 'Уход за лицом', link: 'dermaykhod-za-licom' },
      { name: 'Уход за телом', link: 'dermaykhod-za-telom' },
      { name: 'Уход за волосами', link: 'dermaykhod-za-volosami' },
      { name: 'Детям', link: 'detjam' },
      { name: 'Защита от солнца', link: 'dermazashhita-ot-solnca' },
      { name: 'Мужчинам', link: 'muzhchinam' },
      { name: 'Наборы', link: 'derma-nabory' },
      { name: 'Акне', link: 'dermanaznachenieakne' },
      {
        name: 'Аллергия и покраснения',
        link: 'dermanaznachenieallergija-i-pokrasnenie',
      },
      { name: 'Антивозраст', link: 'dermanaznachenieantivozrast' },
      { name: 'Атопия', link: 'dermanaznachenieatopija' },
      { name: 'Пигментация', link: 'dermanaznacheniepigmentacija' },
      { name: 'Псориаз', link: 'dermanaznacheniepsoriaz' },
      {
        name: 'Заживление и восстановление',
        link: 'dermanaznacheniezazhivlenie-i-vosstanovlenie',
      },
      { name: 'Перхоть', link: 'dermanaznachenieperkhot' },
      { name: 'Выпадение волос', link: 'dermanaznachenievypadenie-volos' },
    ],
  },
  {
    name: 'Гигиена',
    link: 'gigiena',
    items: [
      { name: 'Бытовая химия', link: 'bytovaja-khimija' },
      {
        name: 'Антибактериальные средства гигиены',
        link: 'antibakterialnye-sredstva-gigieny',
      },
      {
        name: 'Ватные и бумажные изделия',
        link: 'vatnye-i-bumazhnye-izdelija',
      },
      { name: 'Дезодоранты', link: 'dezodoranty' },
      { name: 'Женская гигиена', link: 'zhenskaja-gigiena' },
      { name: 'Подгузники', link: 'podguzniki-i-pelenki' },
      {
        name: 'Средства для ванны и душа',
        link: 'sredstva-dlja-vanny-i-dusha',
      },
      {
        name: 'Средства защиты от насекомых',
        link: 'sredstva-zashhity-ot-nasekomykh',
      },
      {
        name: 'Товары для бритья и депиляции',
        link: 'tovary-dlja-britja-i-depiljacii',
      },
      {
        name: 'Уход за зубами и полостью рта',
        link: 'ukhod-za-zubami-i-polostju-rta',
      },
    ],
  },
  {
    name: 'Медицинские изделия и приборы',
    link: 'medicinskie-izdelija-i-pribory',
    items: [
      { name: 'Аптечки', link: 'aptechki' },
      { name: 'Гигиенические приборы', link: 'gigienicheskie-pribory' },
      { name: 'Диагностические приборы', link: 'diagnosticheskie-pribory' },
      { name: 'Диагностические тесты', link: 'diagnosticheskie-testy' },
      { name: 'Кислородные баллоны', link: 'kislorodnye-ballony' },
      {
        name: 'Медицинские расходные материалы',
        link: 'medicinskie-raskhodnye-materialy',
      },
      { name: 'Перевязочные материалы', link: 'perevjazochnye-materialy' },
      { name: 'Презервативы, смазки', link: 'prezervativy-smazki' },
      { name: 'Терапевтические приборы', link: 'terapevticheskie-pribory' },
    ],
  },
  {
    name: 'Мама и малыш',
    link: 'mama-i-malysh',
    items: [
      {
        name: 'Витамины для беременных и кормящих',
        link: 'vitaminy-dlja-beremennykh-i-kormjashhikh',
      },
      { name: 'Гигиена малыша', link: 'gigiena-malysha' },
      { name: 'Детская косметика', link: 'detskaja-kosmetika' },
      { name: 'Детское питание', link: 'detskoe-pitanie' },
      {
        name: 'Для беременных и кормящих мам',
        link: 'dlja-beremennykh-i-kormjashhikh-mam',
      },
      { name: 'Кормление малыша', link: 'kormlenie-malysha' },
      { name: 'Планирование семьи', link: 'planirovanie-semi' },
      { name: 'Подгузники и пеленки', link: 'podguzniki-i-pelenki' },
    ],
  },
  {
    name: 'Диетическое питание',
    link: 'dieticheskoe-pitanie',
    items: [
      { name: 'Батончики, мюсли', link: 'batonchiki-mjusli' },
      { name: 'Заменители сахара', link: 'zameniteli-sakhara' },
      { name: 'Карамель, конфеты', link: 'karamel-konfety' },
      { name: 'Концентраты напитков', link: 'koncentraty-napitkov' },
      { name: 'Минеральная вода', link: 'mineralnaja-voda' },
      { name: 'Отруби, хлебцы', link: 'otrubi-khlebcy' },
      { name: 'Пищевые масла', link: 'pishhevye-masla' },
      {
        name: 'Питание для снижения веса',
        link: 'pitanie-dlja-snizhenija-vesa',
      },
      {
        name: 'Продукты без содержания сахара',
        link: 'produkty-bez-soderzhanija-sakhara',
      },
      { name: 'Функциональное питание', link: 'funkcionalnoe-pitanie' },
    ],
  },
  {
    name: 'Уход за больными',
    link: 'ukhod-za-bolnymi',
    items: [
      { name: 'Впитывающие изделия', link: 'vpityvajushhie-izdelija' },
      {
        name: 'Иглы, шприцы, шприц-ручки, помпы',
        link: 'igly-shpricy-shpricruchki-pompy',
      },
      {
        name: 'Парентеральное и энтеральное питание',
        link: 'parenteralnoe-i-enteralnoe-pitanie',
      },
      { name: 'Спринцовки', link: 'sprincovki' },
    ],
  },
  {
    name: 'Ортопедия',
    link: 'ortopedija',
    items: [
      { name: 'Тренажеры', link: 'trenazhery' },
      { name: 'Функциональный трикотаж', link: 'funkcionalnyj-trikotazh' },
      { name: 'Стельки и корректоры стопы', link: 'stelki-i-korrektory-stopy' },
      { name: 'Средства реабилитации', link: 'sredstva-reabilitacii' },
      { name: 'Массажеры', link: 'massazhery' },
    ],
  },
  {
    name: 'Аптечки',
    link: 'aptechki-raznye',
    items: [
      { name: 'Аптечка первой помощи', link: 'aptechka-pervoj-pomoshhi' },
      { name: 'Аптечка от простуды', link: 'aptechka-ot-prostudy' },
      { name: 'Детская аптечка', link: 'detskaja-aptechka' },
      { name: 'Аптечка при отравлении', link: 'aptechka-ot-otravlenij' },
      { name: 'Аптечка в путешествие', link: 'aptechka-v-puteshestvie' },
      { name: 'Аптечка от аллергии', link: 'aptechka-ot-allergii' },
      {
        name: 'Аптечка для активной зимы',
        link: 'aptechka-dlja-aktivnoj-zimy',
      },
      { name: 'Новогодняя аптечка', link: 'novogodnjaja-aptechka' },
    ],
  },
];

export const profileNavigationsGZ: IHeaderCatalogNavigations[] = [
  {
    id: 0,
    title: 'Мой профиль',
    iconName: IconName.PROFILE,
    isFilled: false,
    link: routerPath.myProfile(),
  },
  {
    id: 1,
    title: 'Бонусная программа',
    iconName: IconName.BONUS_CIRCLES,
    isFilled: false,
    link: routerPath.loyaltyCard(),
  },
  {
    id: 2,
    title: 'Мои покупки',
    iconName: IconName.BASKET_CATALOG_MOBILE,
    isFilled: true,
    link: routerPath.myOrders(),
  },
  {
    id: 3,
    title: 'Приведи друга',
    iconName: IconName.GIFT_2,
    isFilled: false,
    link: routerPath.bringFriend(),
  },
  {
    id: 4,
    title: 'Избранное',
    iconName: IconName.STAR_CATALOG_MOBILE,
    isFilled: false,
    link: routerPath.favorites(),
  },
  {
    id: 5,
    title: 'Выйти',
    iconName: IconName.EXIT,
    isFilled: false,
    link: routerPath.index(),
  },
];

export const profileNavigations366: IHeaderCatalogNavigations[] = [
  {
    id: 0,
    title: 'Мой профиль',
    isFilled: false,
    link: routerPath.myProfile(),
  },
  {
    id: 1,
    title: 'Бонусная программа',
    isFilled: false,
    link: routerPath.loyaltyCard(),
  },
  {
    id: 2,
    title: 'Мои покупки',
    isFilled: true,
    link: routerPath.myOrders(),
  },
  {
    id: 3,
    title: 'Избранное',
    isFilled: false,
    link: routerPath.favorites(),
  },
  {
    id: 4,
    title: 'Выйти',
    isFilled: false,
    link: routerPath.index(),
  },
];

export function getProfileMenuItems(
  theme: THEME,
): Array<IHeaderCatalogNavigations> {
  return theme === THEME.GZ ? profileNavigationsGZ : profileNavigations366;
}

export function getMenuItems(theme: THEME): Array<MenuItem> {
  const menuItems = theme === THEME.THIRTY_SIX_SIX ? menuItems366 : menuItemsGZ;
  const resItems = cloneDeep(menuItems);

  resItems.forEach((menuItem: MenuItem) => {
    if (menuItem.link === 'search-with-promotions') {
      menuItem.link = routerPath.search({ discount: 'Акция' });
    } else if (menuItem.link === 'dermakosmetika') {
      menuItem.link = routerPath.dermakosmetika();
    } else if (menuItem.link === 'landing-kontaktnye-linzi') {
      menuItem.link = routerPath.kontaktnyeLinzi();
    } else {
      menuItem.link = routerPath.categoryId({
        id: getString(menuItem.link),
      }) as RouteLocationRaw;
    }

    if (menuItem.items && menuItem.items.length) {
      menuItem.items.forEach((subMenu) => {
        // @ts-ignore
        subMenu.link = routerPath.categoryId({
          id: getString(subMenu.link),
        }) as RouteLocationRaw;

        if (subMenu.items && subMenu.items.length) {
          subMenu.items.forEach((subMenu2) => {
            // @ts-ignore
            subMenu2.link = routerPath.categoryId({
              id: getString(subMenu2.link),
            }) as RouteLocationRaw;
          });
        }
      });
    }
  });

  return resItems;
}

function getString(link: RouteLocationRaw) {
  return typeof link === 'string' ? link : '';
}
