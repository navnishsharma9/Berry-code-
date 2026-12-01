import { apiClient } from './apiClient';
import { API_ENDPOINTS } from './endpoints';
import type { RawApiProduct } from '../types/product.type';

type ProductsApiPayload =
  | RawApiProduct[]
  | { data?: RawApiProduct[]; products?: RawApiProduct[] };

type SingleProductApiPayload =
  | RawApiProduct
  | { data?: RawApiProduct; product?: RawApiProduct };

export const productApi = {
  getAll(signal?: AbortSignal) {
    return apiClient.get<ProductsApiPayload>(API_ENDPOINTS.PRODUCTS, {
      signal,
    });
  },

  getById(id: string | number, signal?: AbortSignal) {
    return apiClient.get<SingleProductApiPayload>(
      API_ENDPOINTS.PRODUCT_BY_ID(id),
      { signal }
    );
  },
};
