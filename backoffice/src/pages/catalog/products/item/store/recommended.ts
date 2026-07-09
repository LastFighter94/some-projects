import { ref } from 'vue';
import { clone } from 'lodash';
import { defineStore } from 'pinia';
import api from '@/api';
import { LinkDto } from '@/api/generated/link';

export const useRecommendedStore = defineStore('recommended', () => {
  const links = ref<LinkDto[]>([]);
  const linkTemps = ref<LinkDto[]>([]);

  async function fetchRecommened(id: string) {
    const { data } = await api.link.link.findByProductId(id);

    links.value = data;
    linkTemps.value = clone(data);
  }

  function $reset() {
    links.value = [];
    linkTemps.value = [];
  }

  function serverData() {
    const filtredLinks = linkTemps.value.filter((item) => item.linkedProductId && item.linkTypeId);
    const linkTempIds = filtredLinks.map((item) => item.id).filter(Boolean);
    const newItems = filtredLinks.filter((item) => !item.id);
    const updatedItems = filtredLinks.filter((item) => item.id);
    const deletedItems = links.value.filter((item) => !linkTempIds.includes(item.id));

    return {
      newItems,
      updatedItems,
      deletedItems,
    };
  }

  async function saveData(id: string) {
    const { newItems, updatedItems, deletedItems } = serverData();

    const newItemsPromises = newItems.map((item) => {
      return api.link.link.createLink({
        ...item,
        productId: id,
      });
    });

    const updatedItemsPromises = updatedItems.map((item) => {
      return api.link.link.update(item.id as string, item);
    });

    const deletedItemsPromises = deletedItems.map((item) => {
      // eslint-disable-next-line no-underscore-dangle
      return api.link.link._delete(item.id as string);
    });

    await Promise.all([
      ...deletedItemsPromises,
      ...newItemsPromises,
      ...updatedItemsPromises,
    ]);
  }

  return {
    linkTemps,

    fetchRecommened,
    saveData,
    serverData,
    $reset,
  };
});
