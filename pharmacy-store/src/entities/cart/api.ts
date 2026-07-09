import { axios } from '@/app/api';
import { CartItemRequest, PreCartDto } from './model';
import { serverLog } from '@/shared/lib/server-log.ts';

export default {
  updateProduct,
  removeProductFromCart,
  getPreCart,
};

const cartEndpoints = {
  update: (data: CartItemRequest) => axios.post('/api/v2/cart/my/item', data),
  remove: (productId: string, type: string = 'product') =>
    axios.delete(`/api/v2/cart/my/${type}/${productId}`, {
      data: {},
    }),
  preview: () => axios.post<PreCartDto>('/api/v2/cart/my/preview', {}),
};

async function updateProduct(data: CartItemRequest): Promise<boolean> {
  try {
    const { status } = await cartEndpoints.update(data);

    return status === 200;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    throw e;
  }
}
async function removeProductFromCart(productId: string): Promise<boolean> {
  try {
    const { status } = await cartEndpoints.remove(productId);

    return status === 200;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    return false;
  }
}
async function getPreCart(): Promise<PreCartDto | null> {
  try {
    const { data } = await cartEndpoints.preview();

    return data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    return null;
  }
}
