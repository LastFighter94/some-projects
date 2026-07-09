import type { RouteLocationRaw } from 'vue-router';

export interface ProductActiveIngredientFromServer {
  name?: string;
  url?: string;
}

export interface ProductActiveIngredient {
  name: string;
  url: RouteLocationRaw;
}

export interface ProductActiveIngredientLink {
  id?: string;
  name: string;
  url: string;
}
