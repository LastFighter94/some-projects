export enum CommunicationsModalEvents {
  updateVisible = 'update:visible',
  showTemplateModal = 'showTemplateModal',
}

export enum communicationChannels {
  sms = 'SMS',
  email = 'Email',
  push = 'Push',
}

export enum communicationsStatuses {
  delivered = 'Доставлено',
  notSent = 'Не отправлено',
  shipped = 'Отправлено',
}

export interface ICommunication {
  id: string,
  dateAndTime?: string,
  msgText?: string,
  channel?: communicationChannels,
  phoneEmail?: string,
  status?: communicationsStatuses,
}

export const communications: ICommunication[] = [
  {
    id: '1',
    dateAndTime: '24.04.2024 12:09',
    msgText: 'Заказ 003–0405123456/1 успешно создан.',
    channel: communicationChannels.sms,
    phoneEmail: '+7 910 490 58 33',
    status: communicationsStatuses.delivered,
  },
  {
    id: '2',
    dateAndTime: '24.04.2024 12:09',
    msgText: 'Заказ 003–0405123456/1 успешно оплачен.',
    channel: communicationChannels.push,
    phoneEmail: '+7 910 490 58 33',
    status: communicationsStatuses.notSent,
  },
  {
    id: '3',
    dateAndTime: '24.04.2024 12:11',
    msgText: 'Заказ 003–0405123456/1 передан в сборку. Ожидайте уведомления о готовности заказа.',
    channel: communicationChannels.email,
    phoneEmail: 'konstantinov_k@yandex.ru',
    status: communicationsStatuses.shipped,
  },
];

export interface ITemplate {
  name: string,
  msgText: string,
  purpose: string,
  channel: string,
}

export const templates: ITemplate[] = [
  {
    name: 'Заказ изменён',
    msgText: 'Заказ [code] был изменён. Подробнее в личном кабинете',
    purpose: 'Клиенты 36.6',
    channel: 'SMS',
  },
  {
    name: 'Заказ доставлен',
    msgText: 'Заказ [code] доставлен в аптеку [#pointOfServiceUrl]. Срок хранения – [#lifeSpan]',
    purpose: 'Клиенты 36.6',
    channel: 'SMS, Push',
  },
  {
    name: 'Заказ отменён',
    msgText: 'Истёк срок хранения заказа. Заказ [code] был отменён. Подробнее в личном кабинете',
    purpose: 'Клиенты 36.6',
    channel: 'SMS, Push, Email',
  },
];
