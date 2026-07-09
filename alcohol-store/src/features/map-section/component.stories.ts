import type { Meta, StoryFn } from '@storybook/vue3';
import MapSection from './component.vue';

export default {
  title: 'Features / Static Pages / Map Section',
  component: MapSection,
  tags: ['autodocs'],
  args: {
    markers: [
      {
        id: '819',
        name: 'WineState',
        address: 'Москва, Коробейников пер., 1',
        latitude: 55.737229,
        longitude: 37.601094,
        stock: {
          customer: 0,
        },
        subway: {
          code: 0,
          color: '#000000',
          name: 'Unknown',
        },
        brand: {
          id: 0,
          name: 'Unknown',
        },
      },
      {
        id: '868',
        name: 'Mister Wine',
        address: 'Москва, ул. Барклая, 10',
        latitude: 55.743191,
        longitude: 37.499947,
        stock: {
          customer: 0,
        },
        subway: {
          code: 0,
          color: '#000000',
          name: 'Unknown',
        },
        brand: {
          id: 0,
          name: 'Unknown',
        },
      },
      {
        id: '1',
        name: 'Тестовый магазин',
        address: 'Тестовый адрес Москва, Садовая-Сухаревская ул., 13/15',
        latitude: 55,
        longitude: 37,
        stock: {
          customer: 0,
        },
        subway: {
          code: 1,
          color: 'F08',
          name: 'Станция',
        },
        brand: {
          id: 1,
          name: '#f5f4f4',
        },
      },
      {
        id: '381',
        name: 'Bottega',
        address: 'Москва, Ленинградский просп., 36, стр. 30',
        latitude: 55.789487,
        longitude: 37.569796,
        stock: {
          customer: 0,
        },
        subway: {
          code: 0,
          color: '#000000',
          name: 'Unknown',
        },
        brand: {
          id: 0,
          name: 'Unknown',
        },
      },
    ],
  },
} satisfies Meta<typeof MapSection>;

export const Default: StoryFn<typeof MapSection> = (args) => ({
  components: { MapSection },
  setup() {
    return { args };
  },
  template: `
    <MapSection v-bind="args" />`,
});
