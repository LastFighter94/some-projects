import type { Meta, StoryFn } from '@storybook/vue3';
import CallForm from './component.vue';

export default {
  title: 'Features / Static Pages / Call Form',
  component: CallForm,
  tags: ['autodocs'],
} satisfies Meta<typeof CallForm>;

const Template: StoryFn<typeof CallForm> = (args) => ({
  components: { CallForm },
  setup() {
    return { args };
  },
  template: `
    <CallForm v-bind="args" />`,
});

export const Question = Template.bind({});
Question.args = {
  data: {
    title: 'Есть вопросы или предложения?',
    text: 'Свяжитесь с нами — мы готовы ответить на ваши вопросы и учесть пожелания.',
    successTitle: 'Благодарим за обратную связь, это помогает нам расти!',
    successText:
      'Уведомление об ответе на ваш вопрос или пожелание отправим на почту',
    resetButton: 'Задать еще вопрос',
    textarea: {
      label: 'Ваш вопрос*',
      placeholder: 'Введите вопрос',
    },
  },
};

export const Partners = Template.bind({});
Partners.args = {
  data: {
    title: 'Станьте нашим партнером',
    text: 'Получите доступ к эксклюзивным предложениям и выгодным условиям сотрудничества',
    successTitle: 'Спасибо за обращение!',
    successText:
      'Ваша заявка успешно отправлена. Мы свяжемся с вами в течение 2-х рабочих дней для уточнения деталей сотрудничества',
    tabs: [
      { id: 'supplier', label: 'Поставщик' },
      { id: 'store', label: 'Владелец магазина' },
    ],
    fields: [
      {
        name: 'name',
        label: 'Имя*',
        placeholder: 'Введите имя',
      },
      {
        name: 'phone',
        label: 'Номер телефона*',
        placeholder: 'Введите телефон',
      },
    ],
  },
};

export const CorporateClients = Template.bind({});
CorporateClients.args = {
  data: {
    title: 'Заполните форму, чтобы получить консультацию',
    text: 'Оставьте заявку на консультацию, и наш менеджер свяжется с вами в течение 15 минут',
    successTitle: 'Спасибо, что выбираете нас!',
    successText:
      'Мы рады стать частью ваших счастливых моментов. Наш менеджер свяжется с вами в течение 15 минут.',
    fields: [
      {
        name: 'name',
        label: 'Имя*',
        placeholder: 'Введите имя',
      },
      {
        name: 'inn',
        label: 'ИНН или название организации*',
        placeholder: 'Введите ИНН или организацию',
      },
      {
        name: 'phone',
        label: 'Номер телефона*',
        placeholder: 'Введите телефон',
      },
      {
        name: 'email',
        label: 'Email*',
        placeholder: 'Введите email',
      },
    ],
  },
};
