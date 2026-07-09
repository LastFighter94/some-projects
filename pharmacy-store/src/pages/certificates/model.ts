import { StaticPageSidebarItem } from '@/features/static-pages/sidebar/model';

export interface CertificatesCard {
  id: number;
  text: string;
}

export interface QuestionsAnswersCertificates {
  question: string;
  answer: string;
  id: number;
  hasLink?: boolean;
}

export const certificatesCardData366: CertificatesCard[] = [
  {
    id: 1,
    text: `Покупайте подарочные сертификаты
      <a class="link" href="https://egift.mgc-loyalty.ru/apteka366/landing">онлайн</a>
      или во всех аптеках 36,6`,
  },
  {
    id: 2,
    text: 'Выбирайте свой номинал сертификата: 1000, 1500, 2000, 3000, 5000 или 10000 рублей',
  },
  {
    id: 3,
    text: 'Используйте сертификат в течение 3 лет',
  },
];

export const certificatesCardDataGz: CertificatesCard[] = [
  {
    id: 1,
    text: 'Сертификат можно использовать несколько раз, расходуя его баланс постепенно в течение 3 лет.',
  },
  {
    id: 2,
    text: 'Если сумма покупки окажется больше номинала, можно доплатить разницу на кассе. ',
  },
  {
    id: 3,
    text: 'Воспользоваться подарочным сертификатом можно в любой аптеке ГОРЗДРАВ, в том числе оплатить онлайн-заказ.',
  },
];

export const questionsAnswersData366: QuestionsAnswersCertificates[] = [
  {
    id: 1,
    question: 'Где я могу купить подарочный сертификат?',
    answer: `Приобрести подарочный сертификат можно
            <a href="https://egift.mgc-loyalty.ru/apteka366/landing" class="link">онлайн</a>`,
    hasLink: true,
  },
  {
    id: 2,
    question: 'Когда я могу воспользоваться подарочным сертификатом?',
    answer:
      'Подарочный сертификат активируется сразу после оплаты. Сертификат можно использовать несколько раз, расходуя его баланс постепенно.',
  },
  {
    id: 3,
    question: ' Где я могу расплатиться подарочным сертификатом?',
    answer:
      'Воспользоваться подарочным сертификатом можно в любой аптеке 36,6, в том числе оплатить онлайн-заказ.',
  },
  {
    id: 4,
    question: ' Можно ли оплатить сертификатом часть покупки?',
    answer:
      'Любым подарочным сертификатом можно полностью оплатить покупки, а также произвести частичную оплату суммы покупки.',
  },
  {
    id: 5,
    question: ' Какую сумму я могу внести на карту подарочного сертификата?',
    answer:
      'Подарочные сертификаты имеют фиксированные суммы: 1000, 1500, 2000, 3000, 5000 и 10000 рублей.',
  },
  {
    id: 6,
    question: ' Как я могу проверить баланс подарочного сертификата?',
    answer:
      'Проверить остаток на подарочном сертификате можно в аптеке или по телефону +7 (495) 797-63-36.',
  },
  {
    id: 7,
    question: ' Каков срок действия подарочного сертификата? ',
    answer:
      'Подарочный сертификат действителен в течение трех лет с момента приобретения. Остаток денежных средств на подарочном сертификате нельзя обналичить или перечислить на другую карту. Утерянные сертификаты восстановлению или замене не подлежат.',
  },
];

export const questionsAnswersDataGz: QuestionsAnswersCertificates[] = [
  {
    id: 1,
    question: 'Где я могу купить подарочный сертификат?',
    answer: `Приобрести подарочный сертификат можно
            <a href="https://egift.mgc-loyalty.ru/apteka366/landing" class="link">онлайн</a>
            или на кассах в
            <a href="https://gorzdrav.org/medias/-.pdf?context=bWFzdGVyfGltYWdlc3w0NTA4MDB8YXBwbGljYXRpb24vcGRmfGhkMS9oNGEvMTAzNTk1MjEwODM0MjIv0KHQv9C40YHQvtC6INCw0L_RgtC10LoucGRmfGYzNDJhMDYzZDdlMDFjZjc1NjM5MjQ4OGI2ZDljN2EzZmQ3OGQyMzkxY2ZhYjQ5MTE2MmZkZjY5YmZjNGNiYjE" class="link">аптеках</a>`,
    hasLink: true,
  },
  {
    id: 2,
    question: 'Когда я могу воспользоваться подарочным сертификатом?',
    answer:
      'Подарочный сертификат активируется сразу после оплаты на кассе. Действует в течение 3 лет.',
  },
  {
    id: 3,
    question: ' Где я могу расплатиться подарочным сертификатом?',
    answer:
      'Используйте подарочный сертификат для оплаты товаров в любой аптеке ГОРЗДРАВ, в том числе оплатить онлайн-заказ.',
  },
  {
    id: 4,
    question: ' Можно ли оплатить сертификатом часть покупки?',
    answer:
      'Любым подарочным сертификатом можно полностью оплатить покупки, а также произвести частичную оплату суммы покупки.',
  },
  {
    id: 5,
    question: ' Какую сумму я могу внести на карту подарочного сертификата?',
    answer:
      'Подарочные сертификаты имеют фиксированные суммы: 1000, 1500, 2000, 3000, 5000 и 10000 рублей.',
  },
  {
    id: 6,
    question: ' Как я могу проверить баланс подарочного сертификата?',
    answer:
      'Проверить остаток на подарочном сертификате можно в аптеке или по телефону 8 800 700-9-300.',
  },
  {
    id: 7,
    question: ' Каков срок действия подарочного сертификата? ',
    answer:
      'Подарочный сертификат действителен в течение трех лет с момента приобретения. Остаток денежных средств на подарочном сертификате нельзя обналичить или перечислить на другую карту. Утерянные сертификаты восстановлению или замене не подлежат.',
  },
];

export const CertificatesSidebarData366: StaticPageSidebarItem[] = [
  {
    id: 1,
    text: 'Правила использования',
    link: 'https://hb.bizmrg.com/media366_public/sys-master/images/ha8/hb7/12545676771358/Договор%2036%2C6.pdf',
    isInternalLink: false,
  },
  {
    id: 2,
    text: 'Вопросы-ответы',
    link: '/voprosy-otvety-cert',
    isInternalLink: true,
  },
  {
    id: 3,
    text: 'Купить',
    link: 'https://egift.mgc-loyalty.ru/apteka366/landing',
    isInternalLink: false,
  },
];

export const CertificatesSidebarDataGz: StaticPageSidebarItem[] = [
  {
    id: 1,
    text: 'Вопросы-ответы',
    link: '/voprosy-otvety-cert',
    isInternalLink: true,
  },
  {
    id: 2,
    text: 'Полные правила',
    link: 'https://gorzdrav.org/medias/-.pdf?context=bWFzdGVyfGltYWdlc3wxMjIxMDF8YXBwbGljYXRpb24vcGRmfGhjZi9oNGQvMTAzNTk1MjExNDg5NTgv0L_QvtC70L3Ri9C1INC_0YDQsNCy0LjQu9CwLnBkZnxlN2QwMDdiN2UxNTVkNDhhZjdmNWU1NDdmMTQ1M2UyNjZmM2IyNmIzMTYzYTA1ODgzYWQ5MjRkYjM0YTZhMmJh',
    isInternalLink: false,
  },
  {
    id: 3,
    text: 'Купить',
    link: 'https://egift.mgc-loyalty.ru/gorzdrav/landing',
    isInternalLink: false,
  },
];
