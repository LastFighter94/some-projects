import Vodka from '~/assets/images/catalog/vodka.png';
import Vino from '~/assets/images/catalog/vino.png';
import Champagne from '~/assets/images/catalog/champagne.png';
import Cognac from '~/assets/images/catalog/cognac.png';
import Whiskey from '~/assets/images/catalog/whiskey.png';
import Rom from '~/assets/images/catalog/rom.png';
import Liqueur from '~/assets/images/catalog/liqueur.png';
// import JuiceAndWater from '~/assets/images/catalog/juice-and-water.png';
// import Beer from '~/assets/images/catalog/beer.png';
import Jin from '~/assets/images/catalog/jin.png';
import Tequila from '~/assets/images/catalog/tequila.png';
import Vermouth from '~/assets/images/catalog/vermouth.png';
import Absinthe from '~/assets/images/catalog/absinthe.png';
// import Sweets from '~/assets/images/catalog/sweets.png';
import Tableware from '~/assets/images/catalog/tableware.png';
import Glassware from '~/assets/images/catalog/glassware.png';
import EnergyDrinks from '~/assets/images/catalog/energy-drinks.png';
// import PremiumAlcohol from '~/assets/images/catalog/premium-alcohol.png';
// import FoodProducts from '~/assets/images/catalog/food-products.png';
// import TobaccoProducts from '~/assets/images/catalog/tobacco-products.png';
// import GiftSets from '~/assets/images/catalog/gift-sets.png';
// import Tea from '~/assets/images/catalog/tea.png';
// import Accessories from '~/assets/images/catalog/accessories.png';
// import Coffee from '~/assets/images/catalog/coffee.png';
import AccessoriesSecond from '~/assets/images/catalog/accessories-second.png';
import Promotions from '~/assets/images/catalog/promotions.png';

export interface CatalogCategoriesLinks {
  text: string;
  categoryName: string;
}

export interface CatalogCategories {
  title: string;
  links: CatalogCategoriesLinks[];
}

export interface CatalogMenuItem {
  image: string;
  name: string;
  categories: CatalogCategories[];
}

export interface CatalogMenuItemByHands extends CatalogMenuItem {
  text: string;
}

export const catalogDesktopData: CatalogMenuItemByHands[] = [
  {
    image: Vodka,
    name: 'Водка',
    text: 'vodka',
    categories: [
      {
        title: 'Другие типы',
        links: [
          { text: 'Настойка', categoryName: '/nastojka' },
          { text: 'Ракия', categoryName: '/raki' },
          { text: 'Самогон', categoryName: '/samogon' },
          { text: 'Чача', categoryName: '/chacha' },
          { text: 'Шнапс', categoryName: '/shnaps' },
        ],
      },
      {
        title: 'Класс',
        links: [
          { text: 'Стандарт', categoryName: '/standart' },
          { text: 'Премиум', categoryName: '/premium' },
          { text: 'Супер-премиум', categoryName: '/super-premium' },
          { text: 'Ультра-премиум', categoryName: '/ultra-premium' },
        ],
      },
      {
        title: 'Спирт',
        links: [{ text: 'Люкс', categoryName: '/lux' }],
      },
      {
        title: 'Популярные',
        links: [
          { text: 'Absolut', categoryName: '/absolut' },
          { text: 'Finlandia', categoryName: '/finlandia' },
          { text: 'Nemiroff', categoryName: '/nemiroff' },
          { text: 'Parliament', categoryName: '/parlament' },
          { text: 'Белуга', categoryName: '/beluga_beluga' },
          { text: 'Журавли', categoryName: '/juravli' },
          { text: 'Зеленая марка', categoryName: '/zelenaya_marka' },
          { text: 'Мягков', categoryName: '/myagkov' },
          { text: 'Нефть', categoryName: '/neft' },
          { text: 'Путинка', categoryName: '/putinka' },
          { text: 'Русский стандарт', categoryName: '/russki_standart' },
          { text: 'Смирновъ', categoryName: '/smirnov' },
          { text: 'Столичная', categoryName: '/stolichnaya' },
          { text: 'Хаски', categoryName: '/haski' },
          { text: 'Хортиця', categoryName: '/hortitza' },
          { text: 'Царская', categoryName: '/tzarskaya' },
        ],
      },
      {
        title: 'Страна',
        links: [
          { text: 'Австрия', categoryName: '/austria' },
          { text: 'Германия', categoryName: '/germany' },
          { text: 'Грузия', categoryName: '/gruzia' },
          { text: 'Италия', categoryName: '/italy' },
          { text: 'Польша', categoryName: '/poland' },
          { text: 'Россия', categoryName: '/russia' },
          { text: 'США', categoryName: '/usa' },
          { text: 'Украина', categoryName: '/ukraina' },
          { text: 'Финляндия', categoryName: '/finland' },
        ],
      },
      {
        title: 'Вкус',
        links: [
          { text: 'Абрикос', categoryName: '/apricot' },
          { text: 'Анис', categoryName: '/anise' },
          { text: 'Апельсин', categoryName: '/orange' },
          { text: 'Брусника', categoryName: '/cowberry' },
          { text: 'Виноград', categoryName: '/grapes' },
          { text: 'Вишня', categoryName: '/cherry' },
          { text: 'Грейпфрут', categoryName: '/grapefruit' },
          { text: 'Груша', categoryName: '/pear' },
          { text: 'Ежевика', categoryName: '/ejevika' },
          { text: 'Клюква', categoryName: '/cranberries' },
          { text: 'Лайм', categoryName: '/lime' },
          { text: 'Лимон', categoryName: '/lemon' },
          { text: 'Малина', categoryName: '/raspberries' },
          { text: 'Мандарин', categoryName: '/mandarin' },
          { text: 'Мед', categoryName: '/honey' },
          { text: 'Орехи', categoryName: '/nut' },
          { text: 'Перец', categoryName: '/pepper' },
          { text: 'Слива', categoryName: '/plum' },
          { text: 'Смородина', categoryName: '/currant' },
          { text: 'Травы', categoryName: '/herbs' },
          { text: 'Чернослив', categoryName: '/damson' },
        ],
      },
      {
        title: 'Цена',
        links: [
          { text: 'до 250 руб.', categoryName: '/?filter.price.max=250' },
          {
            text: 'от 250 до 500 руб.',
            categoryName: '/?filter.price.min=250&filter.price.max=500',
          },
          {
            text: 'от 500 до 1000 руб.',
            categoryName: '/?filter.price.min=500&filter.price.max=1000',
          },
          { text: 'дороже 1000 руб.', categoryName: '/?filter.price.min=1000' },
        ],
      },
    ],
  },
  {
    image: Champagne,
    name: 'Шампанское',
    text: 'champagne-and-sparkling-wines',
    categories: [
      {
        title: 'По типу',
        links: [
          { text: 'Cava', categoryName: '/sparkling-wine/spain' },
          { text: 'Игристое вино', categoryName: '/sparkling-wine' },
          { text: 'Шампанское', categoryName: '/shampane' },
        ],
      },
      {
        title: 'Сахар',
        links: [
          { text: 'Брют', categoryName: '/brut' },
          { text: 'Полусладкое', categoryName: '/semisweet' },
          { text: 'Полусухое', categoryName: '/semidry' },
          { text: 'Сладкое', categoryName: '/sweet' },
          { text: 'Сухое', categoryName: '/dry' },
          { text: 'Экстра Брют', categoryName: '/extra-bryut' },
          { text: 'Экстра Сухое', categoryName: '/extra-dry' },
        ],
      },
      {
        title: 'Цвет',
        links: [
          { text: 'Белое', categoryName: '/white' },
          { text: 'Голубое', categoryName: '' },
          { text: 'Красное', categoryName: '/red' },
          { text: 'Розовое', categoryName: '/pink' },
        ],
      },
      {
        title: 'Сорта',
        links: [
          { text: 'Chardonnay', categoryName: '/shardone' },
          { text: 'Lambrusco', categoryName: '/lambrusko' },
          { text: 'Moscato', categoryName: '' },
          { text: 'Pinot Noir', categoryName: '/pinot-noir' },
          { text: 'Prosecco', categoryName: '/glera' },
          { text: 'Riesling', categoryName: '/risling' },
        ],
      },
      {
        title: 'Популярные',
        links: [
          { text: 'Abrau Durso', categoryName: '/abraudyurso' },
          { text: 'Asti Martini', categoryName: '' },
          { text: 'Asti Mondoro', categoryName: '/mondoro' },
          { text: 'Bollinger', categoryName: '/bollinger' },
          { text: 'Bosca', categoryName: '/bosca' },
          { text: 'Canti', categoryName: '/canti' },
          { text: 'Cricova', categoryName: '/cricova' },
          { text: 'Gancia', categoryName: '/gancha' },
          { text: 'Gosset', categoryName: '/gosset' },
          { text: 'Lanson', categoryName: '/lanson' },
          { text: 'Lavetti', categoryName: '/lavetti' },
          { text: 'Louis Roederer', categoryName: '/louis-roederer' },
          { text: 'Mastro Binelli', categoryName: '/mastro-binelli' },
          { text: 'Moet & Chandon', categoryName: '/moet-chandon' },
          { text: 'Perrier Jouet', categoryName: '/perrier-jouet' },
          { text: 'Ruinart', categoryName: '/ruinart' },
          { text: 'Santo Stefano', categoryName: '/santo-stefano' },
          { text: 'Sensation', categoryName: '/sensation' },
          { text: 'Tosti', categoryName: '/tosti' },
          { text: 'Valdo', categoryName: '/valdo' },
          { text: 'Veuve Ambal', categoryName: '/veuve-ambal' },
          { text: 'Veuve Clicquot', categoryName: '/veuve-clicquot-ponsardin' },
          { text: 'Zonin', categoryName: '/zonin' },
          { text: 'Балаклава', categoryName: '/balaklava' },
          { text: 'Буржуа', categoryName: '/burjua' },
          { text: 'Лев Голицынъ', categoryName: '/lev-golitsyn' },
          { text: 'Российское', categoryName: '/rossiyskoe_shampanskoe' },
          { text: 'Фанагория', categoryName: '/fanagoria' },
          { text: 'Цимлянское', categoryName: '/tzimlyanskoe' },
          { text: 'Шато Тамань', categoryName: '/chateau-tamagne' },
          { text: 'Dom Perignon', categoryName: '/dom-perignon' },
        ],
      },
      {
        title: 'Страна',
        links: [
          { text: 'Австрия', categoryName: '/austria' },
          { text: 'Германия', categoryName: '/germany' },
          { text: 'Испания', categoryName: '/spain' },
          { text: 'Италия', categoryName: '/italy' },
          { text: 'Молдавия', categoryName: '/moldova' },
          { text: 'Россия', categoryName: '/russia' },
          { text: 'Украина', categoryName: '/ukraina' },
          { text: 'Франция', categoryName: '/france' },
          { text: 'ЮАР', categoryName: '/south-africa' },
        ],
      },
      {
        title: 'Цена',
        links: [
          { text: 'до 200 руб.', categoryName: '/?filter.price.max=200' },
          {
            text: 'от 200 до 500 руб.',
            categoryName: '/?filter.price.min=200&filter.price.max=500',
          },
          {
            text: 'от 500 до 1000 руб.',
            categoryName: '/?filter.price.min=500&filter.price.max=1000',
          },
          {
            text: 'от 1000 до 3000 руб.',
            categoryName: '/?filter.price.min=1000&filter.price.max=3000',
          },
          { text: 'дороже 3000 руб.', categoryName: '/?filter.price.min=3000' },
        ],
      },
      {
        title: 'Упаковка',
        links: [
          { text: 'В подарочной упаковке', categoryName: '/gift' },
          { text: 'Без подарочной упаковки', categoryName: '/normal' },
        ],
      },
    ],
  },
  {
    image: Vino,
    name: 'Вино',
    text: 'wine',
    categories: [
      {
        title: 'По типу',
        links: [
          { text: 'Винный напиток', categoryName: '/wine-drink' },
          { text: 'Кагор', categoryName: '/cagor' },
          { text: 'Мадера', categoryName: '/madera' },
          { text: 'Марсала', categoryName: '/marsala' },
          { text: 'Портвейн', categoryName: '/portwein' },
          { text: 'Саке', categoryName: '/sake' },
          { text: 'Токай', categoryName: '/tokaj/hungary/tokai' },
          { text: 'Херес', categoryName: '/heres' },
        ],
      },
      {
        title: 'По цвету',
        links: [
          { text: 'Белое', categoryName: '/white' },
          { text: 'Красное', categoryName: '/red' },
          { text: 'Оранжевое', categoryName: '/orange-wine' },
          { text: 'Розовое', categoryName: '/pink' },
        ],
      },
      {
        title: 'Сорт винограда',
        links: [
          { text: 'Альбариньо', categoryName: '/albarinio' },
          { text: 'Альянико', categoryName: '/alianico' },
          { text: 'Барберо', categoryName: '/barbera' },
          { text: 'Вионье', categoryName: '/viognier' },
          { text: 'Гарганега', categoryName: '/garganega' },
          { text: 'Гевюрцтраминер', categoryName: '/gewurztraminer' },
          { text: 'Гренаш', categoryName: '/grenache_garnacha' },
          { text: 'Грюнер Вельтлинер', categoryName: '/gruner-veltliner' },
          { text: 'Зинфандель', categoryName: '/zinfandel' },
          { text: 'Изабелла', categoryName: '/isabella' },
          { text: 'Каберне Совиньон', categoryName: '/cabernet-sauvignon' },
          { text: 'Каберне Фран', categoryName: '/cabernet-franc' },
          { text: 'Карменер', categoryName: '/carmenere' },
          { text: 'Мальбек', categoryName: '/malbec' },
          { text: 'Мерло', categoryName: '/merlo' },
          { text: 'Монтепульчано', categoryName: '/montepulciano' },
          { text: 'Мурведр', categoryName: '/mourvedre' },
          { text: 'Мускат', categoryName: '/muscat' },
          { text: 'Неббиоло', categoryName: '/nebbiolo' },
          { text: 'Негроамаро', categoryName: '/negroamaro' },
          { text: "Неро д'Аволо", categoryName: '/nero-davolo' },
          { text: 'Пино Блан', categoryName: '/pinoblan' },
          { text: 'Пино-Гри', categoryName: '/pinot-grigio' },
          { text: 'Пино-Нуар', categoryName: '/pinot-noir' },
          { text: 'Пти Вердо', categoryName: '/petit-verdot' },
          { text: 'Рислинг', categoryName: '/risling' },
          { text: 'Санджовезе', categoryName: '/sangiovese' },
          { text: 'Саперави', categoryName: '/saperavi' },
          { text: 'Совиньон', categoryName: '/sauvignon' },
          { text: 'Совиньон Блан', categoryName: '/sauvignon-blanc' },
          { text: 'Темпранильо', categoryName: '/tempranillo' },
          { text: 'Треббьяно', categoryName: '/trebbiano' },
          { text: 'Шардонне', categoryName: '/shardone' },
          { text: 'Шенен Блан', categoryName: '/chenin-blanc' },
          { text: 'Шираз', categoryName: '/shiraz' },
        ],
      },
      {
        title: 'Страна',
        links: [
          { text: 'Абхазия', categoryName: '/abhazia' },
          { text: 'Австралия', categoryName: '/australia' },
          { text: 'Австрия', categoryName: '/austria' },
          { text: 'Аргентина', categoryName: '/argentina' },
          { text: 'Армения', categoryName: '/armenia' },
          { text: 'Болгария', categoryName: '/bulgaria' },
          { text: 'Венгрия', categoryName: '/hungary' },
          { text: 'Германия', categoryName: '/germany' },
          { text: 'Греция', categoryName: '/greece' },
          { text: 'Грузия', categoryName: '/gruzia' },
          { text: 'Испания', categoryName: '/spain' },
          { text: 'Италия', categoryName: '/italy' },
          { text: 'Молдавия', categoryName: '/moldova' },
          { text: 'Новая Зеландия', categoryName: '/new-zealand' },
          { text: 'Португалия', categoryName: '/portugal' },
          { text: 'Россия', categoryName: '/russia' },
          { text: 'США', categoryName: '/usa' },
          { text: 'Украина', categoryName: '/ukraina' },
          { text: 'Франция', categoryName: '/france' },
          { text: 'Чили', categoryName: '/chile' },
          { text: 'ЮАР', categoryName: '/south-africa' },
          { text: 'Япония', categoryName: '/japan' },
        ],
      },
      {
        title: 'Популярные',
        links: [
          { text: 'Barefoot', categoryName: '/barefoot' },
          { text: 'Beringer', categoryName: '/beringer' },
          { text: 'Concha y Toro', categoryName: '/concha-y-toro' },
          { text: "Churchill's", categoryName: '/churchills' },
          { text: 'Chianti Classico', categoryName: '/chianti-classico' },
          { text: 'Fonseca', categoryName: '/fonseca' },
          { text: "Jacob's Creek", categoryName: '/jacobs-creek' },
          { text: "Taylor's", categoryName: '/taylors' },
          { text: 'Массандра', categoryName: '/massandra' },
        ],
      },
      {
        title: 'Сахар',
        links: [
          { text: 'Брют', categoryName: '/brut' },
          { text: 'Полусладкое', categoryName: '/semisweet' },
          { text: 'Полусухое', categoryName: '/semidry' },
          { text: 'Сладкое', categoryName: '/sweet' },
          { text: 'Сухое', categoryName: '/dry' },
        ],
      },
      {
        title: 'Цвет и сахар',
        links: [
          { text: 'Белое сухое', categoryName: '/dry/white' },
          { text: 'Красное полусладкое', categoryName: '/semisweet/red' },
          { text: 'Красное сухое', categoryName: '/dry/red' },
        ],
      },
      {
        title: 'Цена',
        links: [
          { text: 'Вино до 500 руб.', categoryName: '?price=0-500' },
          { text: 'от 500 до 1000 руб.', categoryName: '?price=500-1000' },
          { text: 'от 1000 до 3000 руб.', categoryName: '?price=1000-3000' },
          { text: 'от 3000 до 5000 руб.', categoryName: '?price=3000-5000' },
          { text: 'дороже 5000 руб.', categoryName: '?price=5000+' },
        ],
      },
    ],
  },
  {
    image: Cognac,
    name: 'Коньяк',
    text: 'cognac',
    categories: [
      {
        title: 'По типу',
        links: [
          { text: 'Арманьяк', categoryName: '/armaniac' },
          { text: 'Бренди', categoryName: '/brendi' },
          { text: 'Кальвадос', categoryName: '/calvados' },
          { text: 'Коньяк', categoryName: '/cogniac' },
          { text: 'Метакса', categoryName: '/type-metaxa' },
        ],
      },
      {
        title: 'Класс',
        links: [
          { text: 'VS', categoryName: '/vs' },
          { text: 'VSOP', categoryName: '/vsop' },
          { text: 'VVSOP', categoryName: '/vvsop' },
          { text: 'XO', categoryName: '/xo' },
          { text: 'Extra', categoryName: '/extra' },
          { text: 'Napoleon', categoryName: '/napoleon' },
          { text: '3 звезды', categoryName: '/3star' },
          { text: '4 звезды', categoryName: '/4star' },
          { text: '5 звезд', categoryName: '/5star' },
          { text: 'КВ', categoryName: '/kv' },
          { text: 'КВВК', categoryName: '/kvvk' },
          { text: 'КС', categoryName: '/ks' },
          { text: 'ОС', categoryName: '/os' },
        ],
      },
      {
        title: 'Популярные',
        links: [
          { text: 'Bonaparte', categoryName: '/bonapart' },
          { text: 'Camus', categoryName: '/camus' },
          { text: 'Courvoisier', categoryName: '/courvoisier' },
          { text: 'Darroze', categoryName: '/darroze' },
          { text: 'Favraud', categoryName: '/favro' },
          { text: 'Frapin', categoryName: '/frapin' },
          { text: 'Hennessy', categoryName: '/hennessy' },
          { text: 'Kremlin Award', categoryName: '/kremlin_award' },
          { text: 'Lheraud', categoryName: '/lheraud' },
          { text: 'Maison Gelas', categoryName: '/maison-gelas' },
          { text: 'Martell', categoryName: '/martell' },
          { text: 'Metaxa', categoryName: '/metaxa' },
          { text: 'Remy Martin', categoryName: '/remi_martin' },
          { text: 'Арарат', categoryName: '/ararat' },
          { text: 'Арвинко', categoryName: '/arvinko' },
          { text: 'Барклай де Толли', categoryName: '/barklay-de-tolli' },
          { text: 'Бастион', categoryName: '/bastion' },
          { text: 'Дербент', categoryName: '/derbent' },
          { text: 'Золотая выдержка', categoryName: '/zolotaya_vyiderjka' },
          { text: 'Кизляр', categoryName: '/kizlyar' },
          { text: 'КиНовский', categoryName: '/kinovsky' },
          { text: 'Старейшина', categoryName: '/stareshina' },
          { text: 'Старый Кенигсберг', categoryName: '/stariy_kenigsberg' },
          { text: 'Фанагория', categoryName: '/fanagoria' },
          { text: 'Царь Тигран', categoryName: '/tzar-tigran' },
          { text: 'Шахназарян', categoryName: '/shahnazaryan' },
        ],
      },
      {
        title: 'Страна',
        links: [
          { text: 'Армения', categoryName: '/armenia' },
          { text: 'Грузия', categoryName: '/gruzia' },
          { text: 'Испания', categoryName: '/spain' },
          { text: 'Италия', categoryName: '/italy' },
          { text: 'Молдова', categoryName: '/moldova' },
          { text: 'Россия', categoryName: '/russia' },
          { text: 'Украина', categoryName: '/ukraina' },
          { text: 'Франция', categoryName: '/france' },
        ],
      },
      {
        title: 'Цена',
        links: [
          { text: 'до 250 руб.', categoryName: '?price=0-250' },
          { text: 'от 250 до 500 руб.', categoryName: '?price=250-500' },
          { text: 'от 500 до 1000 руб.', categoryName: '?price=500-1000' },
          { text: 'от 1000 до 3000 руб.', categoryName: '?price=1000-3000' },
          { text: 'дороже 3000 руб.', categoryName: '?price=3000+' },
        ],
      },
      {
        title: 'Упаковка',
        links: [{ text: 'В подарочной упаковке', categoryName: '/gift' }],
      },
    ],
  },
  {
    image: Whiskey,
    name: 'Виски',
    text: 'wiskey',
    categories: [
      {
        title: 'Тип',
        links: [
          { text: 'Бурбон', categoryName: '/bourbon' },
          { text: 'Зерновой', categoryName: '/cereal' },
          { text: 'Купажированный', categoryName: '/blended' },
          { text: 'Односолодовый', categoryName: '/single-malt' },
          { text: 'Солодовый', categoryName: '/malt' },
        ],
      },
      {
        title: 'Страна',
        links: [
          { text: 'Ирландия', categoryName: '/ireland' },
          { text: 'США', categoryName: '/usa' },
          { text: 'Шотландия', categoryName: '/scotland' },
          { text: 'Япония', categoryName: '/japan' },
        ],
      },
      {
        title: 'Популярные',
        links: [
          { text: "Ballantine's", categoryName: '/ballantines' },
          { text: 'Bells', categoryName: '/bells' },
          { text: 'Bushmills', categoryName: '/bushmills' },
          { text: 'Chivas Regal', categoryName: '/chivas-regal' },
          { text: "Dewar's", categoryName: '/dewars' },
          { text: 'Glenfiddich', categoryName: '/glenfiddich' },
          { text: 'Glen Grant', categoryName: '/glen-grant' },
          { text: "Grant's", categoryName: '/grants' },
          { text: 'Isle of Jura', categoryName: '/isle-of-jura' },
          { text: 'Jack Daniels', categoryName: '/jack-daniels' },
          { text: 'Jameson', categoryName: '/jameson' },
          { text: 'Jim Beam', categoryName: '/jim-beam' },
          { text: 'Johnnie Walker', categoryName: '/johnnie-walker' },
          { text: 'Macallan', categoryName: '/macallan' },
          { text: 'Tullamore Dew', categoryName: '/tullamore-dew' },
          { text: 'White Horse', categoryName: '/white-horse' },
          { text: 'Wild Turkey', categoryName: '/wild-turkey' },
        ],
      },
      {
        title: 'Цена',
        links: [
          { text: 'до 500 руб.', categoryName: '?price=0-500' },
          { text: 'от 500 до 1000 руб.', categoryName: '?price=500-1000' },
          { text: 'от 1000 до 2000 руб.', categoryName: '?price=1000-2000' },
          { text: 'дороже 2000 руб.', categoryName: '?price=2000+' },
        ],
      },
    ],
  },
  {
    image: Rom,
    name: 'Ром',
    text: 'rom',
    categories: [
      {
        title: 'Тип',
        links: [
          { text: 'Белый', categoryName: '/white' },
          { text: 'Золотой', categoryName: '/golden' },
          { text: 'Темный', categoryName: '/dark' },
        ],
      },
      {
        title: 'Популярные',
        links: [
          { text: 'Bacardi', categoryName: '/bacardi' },
          { text: 'Brugal', categoryName: '/brugal' },
          { text: 'Captain Morgan', categoryName: '/captain-morgan' },
          { text: 'Contrabando', categoryName: '/contrabando' },
          { text: "Doorly's", categoryName: '/doorlys' },
          { text: 'Havana Club', categoryName: '/havana-club' },
          { text: 'Mount Gay', categoryName: '/mount-gay' },
        ],
      },
      {
        title: 'Страна',
        links: [
          { text: 'Барбадос', categoryName: '/barbados' },
          { text: 'Доминикана', categoryName: '/dominican-republic' },
          { text: 'Испания', categoryName: '/spain' },
          { text: 'Куба', categoryName: '/cuba' },
          { text: 'Ямайка', categoryName: '/jamaica' },
        ],
      },
      {
        title: 'Цена',
        links: [
          { text: 'до 1000 руб.', categoryName: '?price=0-1000' },
          { text: 'дороже 1000 руб.', categoryName: '?price=1000+' },
        ],
      },
    ],
  },
  {
    image: Liqueur,
    name: 'Ликеры',
    text: 'liqueur',
    categories: [
      {
        title: 'Тип',
        links: [{ text: 'Самбука', categoryName: '/sambuka' }],
      },
      {
        title: 'Вкус',
        links: [
          { text: 'Адвокат', categoryName: '/advocaat' },
          { text: 'Кофейный', categoryName: '/coffee' },
          { text: 'Сливочный', categoryName: '/creamy' },
          { text: 'С травами', categoryName: '/spice' },
          { text: 'Фруктово-ягодный', categoryName: '/fruit-and-berry' },
          { text: 'Шоколадный', categoryName: '/chocolate' },
        ],
      },
      {
        title: 'Крепость',
        links: [
          { text: 'Кремы', categoryName: '/cream-liqueur' },
          { text: 'Десертные', categoryName: '/dessert' },
          { text: 'Крепкие', categoryName: '/hard' },
        ],
      },
      {
        title: 'Цвет',
        links: [
          { text: 'Белый', categoryName: '/white' },
          { text: 'Желтый', categoryName: '/yellow' },
          { text: 'Зеленый', categoryName: '/green' },
          { text: 'Красный', categoryName: '/red' },
          { text: 'Розовый', categoryName: '/pink' },
          { text: 'Синий', categoryName: '/blue' },
          { text: 'Черный', categoryName: '/black' },
        ],
      },
      {
        title: 'Популярные',
        links: [
          { text: 'Amaretto', categoryName: '/amaretto' },
          { text: 'Baileys', categoryName: '/baileys' },
          { text: 'Becherovka', categoryName: '/becherovka' },
          { text: 'Benedictine', categoryName: '/benedictine' },
          { text: 'Cointreau', categoryName: '/cointreau' },
          { text: 'Drambuie', categoryName: '/drambuie' },
          { text: 'Frangelico', categoryName: '/frangelico' },
          { text: 'Jagermeister', categoryName: '/jagermeister' },
          { text: 'Kahlua', categoryName: '/kahlua' },
          { text: 'Malibu', categoryName: '/malibu' },
          { text: 'Tia Maria', categoryName: '/tia-maria' },
        ],
      },
      {
        title: 'Страна',
        links: [
          { text: 'Австрия', categoryName: '/austria' },
          { text: 'Голландия', categoryName: '/netherland' },
          { text: 'Ирландия', categoryName: '/ireland' },
          { text: 'Италия', categoryName: '/italy' },
          { text: 'Финляндия', categoryName: '/finland' },
          { text: 'Франция', categoryName: '/france' },
          { text: 'Чехия', categoryName: '/czech-republic' },
          { text: 'Шотландия', categoryName: '/scotland' },
        ],
      },
      {
        title: 'Цена',
        links: [
          { text: 'до 500 руб.', categoryName: '?price=0-500' },
          { text: 'от 500 до 1500 руб.', categoryName: '?price=500-1500' },
          { text: 'дороже 1500 руб.', categoryName: '?price=1500+' },
        ],
      },
    ],
  },
  {
    image: Jin,
    name: 'Джин',
    text: 'gin',
    categories: [
      {
        title: 'Популярные',
        links: [
          { text: 'Beefeater', categoryName: '/befeater' },
          { text: 'Bols', categoryName: '/bols' },
          { text: 'Bombay Sapphire', categoryName: '/bombay_sapphire' },
          { text: "Broker's", categoryName: '/brokers-gin-limited' },
          { text: "Gordon's", categoryName: '/gordons' },
          { text: "Greenall's", categoryName: '/greenalls' },
          { text: "Hayman's", categoryName: '/haymans' },
          { text: 'London Hill', categoryName: '/london_hill' },
          { text: 'Tanqueray', categoryName: '/tanqueray' },
        ],
      },
      {
        title: 'Страна',
        links: [
          { text: 'Великобритания', categoryName: '/united-kingdom' },
          { text: 'Голландия', categoryName: '/netherland' },
          { text: 'Россия', categoryName: '/russia' },
          { text: 'США', categoryName: '/usa' },
          { text: 'Финляндия', categoryName: '/finland' },
          { text: 'Франция', categoryName: '/france' },
          { text: 'Шотландия', categoryName: '/scotland' },
        ],
      },
    ],
  },
  {
    image: Tequila,
    name: 'Текила',
    text: 'tequila',
    categories: [
      {
        title: 'Другие типы',
        links: [{ text: 'Мескаль', categoryName: '/meskal' }],
      },
      {
        title: 'Цвет',
        links: [
          { text: 'Белая', categoryName: '/silver' },
          { text: 'Золотая', categoryName: '/gold' },
          { text: 'Шоколадная', categoryName: '/' },
        ],
      },
      {
        title: 'Выдержка',
        links: [
          { text: 'Без выдержки', categoryName: '/' },
          { text: 'Молодая', categoryName: '/' },
          { text: 'Отдохнувшая', categoryName: '/reposado' },
          { text: 'Выдержанная', categoryName: '/anejo' },
          { text: 'Экстра выдержанная', categoryName: '/extra-anejo' },
        ],
      },
      {
        title: 'Популярные',
        links: [
          { text: 'Agavita', categoryName: '/agavita' },
          { text: 'Camino Real', categoryName: '/camino_real' },
          { text: 'Cazadores', categoryName: '/cazadores' },
          { text: 'Don Julio', categoryName: '/don-julio' },
          { text: 'El Jimador', categoryName: '/el-jimador' },
          { text: 'Herradura', categoryName: '/herradura' },
          { text: 'Jose Cuervo', categoryName: '/jose-cuervo' },
          { text: 'Olmeca', categoryName: '/olmeca' },
          { text: 'Patron', categoryName: '/patron-spirits' },
          { text: 'Pepe Lopez', categoryName: '/pepe-lopez' },
          { text: 'Sauza', categoryName: '/sauza' },
          { text: 'Sierra', categoryName: '/sierra' },
          { text: 'Tres Sombreros', categoryName: '/tres-sombreros' },
          { text: 'Rancho Alegre', categoryName: '/rancho-alegre' },
        ],
      },
      {
        title: 'Тип сырья',
        links: [
          { text: 'Премиум', categoryName: '/agave' },
          { text: 'Стандарт', categoryName: '/mix' },
        ],
      },
      {
        title: 'Страна',
        links: [
          { text: 'Мексика', categoryName: '/mexico' },
          { text: 'США', categoryName: '/usa' },
        ],
      },
      {
        title: 'Цена',
        links: [
          { text: 'до 1000 руб.', categoryName: '/?filter.price.max=1000' },
          {
            text: 'от 1000 до 2000 руб.',
            categoryName: '/?filter.price.min=1000&filter.price.max=2000',
          },
          { text: 'дороже 2000 руб.', categoryName: '/?filter.price.min=2000' },
        ],
      },
    ],
  },
  {
    image: Vermouth,
    name: 'Вермут',
    text: 'vermut',
    categories: [
      {
        title: 'Цвет',
        links: [
          { text: 'Белый', categoryName: '/white' },
          { text: 'Красный', categoryName: '/red' },
          { text: 'Розовый', categoryName: '/pink' },
        ],
      },
      {
        title: 'Сахар',
        links: [
          { text: 'Сладкий', categoryName: '/sweet' },
          { text: 'Сухой', categoryName: '/dry' },
        ],
      },
      {
        title: 'Популярные',
        links: [
          { text: 'Carpano', categoryName: '/carpano' },
          { text: 'Cin&Cin', categoryName: '/cin-cin' },
          { text: 'Cinzano', categoryName: '/cinzano' },
          { text: 'Delasy', categoryName: '/delasy' },
          { text: 'Gancia', categoryName: '/gancha' },
          { text: 'Martini', categoryName: '/martini' },
          { text: 'Salvatore', categoryName: '/salvatore' },
          { text: 'Крымский', categoryName: '/kryimski_vinnyi_zavod' },
        ],
      },
      {
        title: 'Страна',
        links: [
          { text: 'Германия', categoryName: '/germany' },
          { text: 'Испания', categoryName: '/spain' },
          { text: 'Италия', categoryName: '/italy' },
          { text: 'Россия', categoryName: '/russia' },
          { text: 'Франция', categoryName: '/france' },
        ],
      },
      {
        title: 'Цена',
        links: [
          {
            text: 'до 500 руб.',
            categoryName: '/?filter.price.min=1&filter.price.max=500',
          },
          {
            text: 'от 500 до 1000 руб.',
            categoryName: '/?filter.price.min=500&filter.price.max=1000',
          },
        ],
      },
    ],
  },
  {
    image: Absinthe,
    name: 'Абсент',
    text: 'absent',
    categories: [
      {
        title: 'Цвет',
        links: [
          { text: 'Белый', categoryName: '/white' },
          { text: 'Зеленый', categoryName: '/green' },
          { text: 'Красный', categoryName: '/red' },
          { text: 'Синий', categoryName: '/blue' },
          { text: 'Черный', categoryName: '/black' },
        ],
      },
      {
        title: 'Популярные',
        links: [
          { text: 'Tunel', categoryName: '/tunel' },
          { text: 'Xenta', categoryName: '/xenta' },
        ],
      },
      {
        title: 'Страна',
        links: [
          { text: 'Испания', categoryName: '/spain' },
          { text: 'Италия', categoryName: '/italy' },
          { text: 'Франция', categoryName: '/france' },
          { text: 'Чехия', categoryName: '/czech-republic' },
          { text: 'Швейцария', categoryName: '/switzerland' },
        ],
      },
    ],
  },
  {
    image: Glassware,
    name: 'Бокалы',
    text: 'glasses',
    categories: [
      {
        title: 'Тип',
        links: [
          { text: 'Бокалы', categoryName: '/glasses' },
          { text: 'Стаканы', categoryName: '/glassful' },
          { text: 'Рюмки', categoryName: '/small-glass' },
        ],
      },
      {
        title: 'По напиткам',
        links: [
          { text: 'Для вина', categoryName: '/for-wine' },
          { text: 'Для игристого вина', categoryName: '/for-sparkling-wine' },
          { text: 'Для шампанского', categoryName: '/for-champagne' },
          { text: 'Для виски', categoryName: '/for-whisky' },
          { text: 'Для пива', categoryName: '/for-beer' },
          { text: 'Для коньяка', categoryName: '/for-cognac' },
          { text: 'Для воды', categoryName: '/for-water' },
          { text: 'Для коктейлей', categoryName: '/for-cocktail' },
          { text: 'Для вермута', categoryName: '/for-vermuth' },
        ],
      },
    ],
  },
  {
    image: Tableware,
    name: 'Посуда',
    text: 'posuda',
    categories: [],
  },
  {
    image: AccessoriesSecond,
    name: 'Аксессуары',
    text: 'accessories',
    categories: [],
  },
  {
    image: '',
    name: 'Ракия',
    text: 'vodka/raki',
    categories: [],
  },
  {
    image: '',
    name: 'Бренди',
    text: 'cognac/brendi',
    categories: [],
  },
  {
    image: '',
    name: 'Бальзамы',
    text: 'outlets-and-switches',
    categories: [],
  },
  {
    image: EnergyDrinks,
    name: 'Слабоалкогольные и энергетические напитки',
    text: 'low-alcohol',
    categories: [],
  },
  {
    image: '',
    name: 'Кальвадос',
    text: 'cognac/calvados',
    categories: [],
  },
  {
    image: '',
    name: 'Бренды',
    text: 'brands',
    categories: [],
  },
  {
    image: Promotions,
    text: 'actions',
    name: 'Акции',
    categories: [],
  },
  // {
  //   image: JuiceAndWater,
  //   name: 'Соки и воды',
  //   categories: [
  //     {
  //       title: 'Популярные',
  //       links: [
  //         { text: 'Absolut', categoryName: '' },
  //         { text: 'Finlandia', categoryName: '' },
  //         { text: 'Nemiroff', categoryName: '' },
  //         { text: 'Parliament', categoryName: '' },
  //         { text: 'Белуга', categoryName: '' },
  //         { text: 'тест', categoryName: '' },
  //       ],
  //     },
  //   ],
  // },
  // {
  //   image: Beer,
  //   name: 'Пиво',
  //   categories: [
  //     {
  //       title: 'Популярные',
  //       links: [
  //         { text: 'Absolut', categoryName: '' },
  //         { text: 'Finlandia', categoryName: '' },
  //         { text: 'Nemiroff', categoryName: '' },
  //         { text: 'Parliament', categoryName: '' },
  //         { text: 'Белуга', categoryName: '' },
  //         { text: 'тест', categoryName: '' },
  //       ],
  //     },
  //   ],
  // },
  // {
  //   image: Sweets,
  //   name: 'Сладости',
  //   categories: [
  //     {
  //       title: 'Популярные',
  //       links: [
  //         { text: 'Absolut', categoryName: '' },
  //         { text: 'Finlandia', categoryName: '' },
  //         { text: 'Nemiroff', categoryName: '' },
  //         { text: 'Parliament', categoryName: '' },
  //         { text: 'Белуга', categoryName: '' },
  //         { text: 'тест', categoryName: '' },
  //       ],
  //     },
  //   ],
  // },
  // {
  //   image: PremiumAlcohol,
  //   name: 'Элитный алкоголь',
  //   categories: [],
  // },
  // {
  //   image: FoodProducts,
  //   name: 'Продукты питания',
  //   categories: [],
  // },
  // {
  //   image: TobaccoProducts,
  //   name: 'Табачная продукция',
  //   categories: [],
  // },
  // {
  //   image: GiftSets,
  //   name: 'Подарочные наборы',
  //   categories: [],
  // },
  // {
  //   image: Tea,
  //   name: 'Чай',
  //   categories: [],
  // },
  // {
  //   image: Coffee,
  //   name: 'Кофе',
  //   categories: [],
  // },
  // {
  //   image: Promotions,
  //   name: 'Акции',
  //   categories: [],
  // },
];
