import axios from 'axios';
import { productApi } from '../api/product.api';
import { API_ENDPOINTS } from '../api/endpoints';
import type {
  Product,
  ProductDetailFetchResult,
  ProductsFetchResult,
  RawApiProduct,
} from '../types/product.type';

const RENDER_FALLBACK_BASE_URL = 'https://fakeshopapi-l2ng.onrender.com/app/v1/';

function parseNumber(value: number | string | undefined): number | undefined {
  if (typeof value === 'number' && !Number.isNaN(value)) return value;
  if (typeof value === 'string') {
    const parsed = Number.parseFloat(value);
    if (!Number.isNaN(parsed)) return parsed;
  }
  return undefined;
}

function normalizeProduct(raw: RawApiProduct, index: number): Product {
  const id = String(raw._id ?? raw.id ?? index + 1);
  const title = raw.name ?? raw.title ?? `Product ${id}`;

  const discounted = parseNumber(raw.discounted_price);
  const retail = parseNumber(raw.retail_price);
  const basePrice = parseNumber(raw.price);
  const price = discounted ?? basePrice ?? retail ?? 0;

  let category = 'General';
  if (Array.isArray(raw.category) && raw.category.length > 0) {
    category = raw.category[0];
  } else if (typeof raw.category === 'string' && raw.category.trim()) {
    category = raw.category;
  } else if (
    raw.category &&
    typeof raw.category === 'object' &&
    'name' in raw.category &&
    raw.category.name
  ) {
    category = raw.category.name;
  }

  const rawGallery = Array.isArray(raw.images)
    ? raw.images.filter((img): img is string => Boolean(img))
    : [];

  const primaryImage = raw.image || raw.thumbnail || rawGallery[0] || '';

  const images =
    rawGallery.length > 0
      ? Array.from(new Set(primaryImage ? [primaryImage, ...rawGallery] : rawGallery))
      : primaryImage
        ? [primaryImage]
        : [];

  const rating =
    typeof raw.rating === 'object' && raw.rating !== null
      ? {
          rate: Number(raw.rating.rate ?? 4.5),
          count: Number(raw.rating.count ?? raw.reviewsCount ?? 0),
        }
      : {
          rate: typeof raw.rating === 'number' ? raw.rating : 4.5,
          count: Number(raw.reviewsCount ?? 0),
        };

  return {
    id,
    title,
    price,
    retailPrice: retail && retail > price ? retail : undefined,
    description: raw.description ?? '',
    category,
    image: primaryImage,
    images,
    brand: raw.brand,
    stock: raw.stock,
    rating,
  };
}

function extractProductList(payload: unknown): RawApiProduct[] {
  if (Array.isArray(payload)) return payload as RawApiProduct[];
  if (payload && typeof payload === 'object') {
    const obj = payload as { data?: unknown; products?: unknown };
    if (Array.isArray(obj.data)) return obj.data as RawApiProduct[];
    if (Array.isArray(obj.products)) return obj.products as RawApiProduct[];
  }
  return [];
}

function extractSingleProduct(payload: unknown): RawApiProduct | null {
  if (!payload || typeof payload !== 'object') return null;
  const obj = payload as { data?: unknown; product?: unknown } & RawApiProduct;
  if (obj.data && typeof obj.data === 'object') return obj.data as RawApiProduct;
  if (obj.product && typeof obj.product === 'object') {
    return obj.product as RawApiProduct;
  }
  if (obj._id || obj.id || obj.name || obj.title) return obj;
  return null;
}

export const productService = {
  async getProducts(signal?: AbortSignal): Promise<ProductsFetchResult> {
    try {
      const response = await productApi.getAll(signal);
      const list = extractProductList(response.data);
      return { products: list.map(normalizeProduct) };
    } catch (primaryError: unknown) {
      if (signal?.aborted) {
        return { products: [], error: 'Request aborted' };
      }
      try {
        const fallbackRes = await axios.get(
          `${RENDER_FALLBACK_BASE_URL}${API_ENDPOINTS.PRODUCTS}`,
          { signal, timeout: 10000 }
        );
        const list = extractProductList(fallbackRes.data);
        return { products: list.map(normalizeProduct) };
      } catch (secondaryError: unknown) {
        const message =
          secondaryError instanceof Error
            ? secondaryError.message
            : primaryError instanceof Error
              ? primaryError.message
              : 'Unable to reach FakeShopAPI';
        return {
          products: [],
          error: message,
        };
      }
    }
  },

  async getProductById(
    id: string,
    signal?: AbortSignal
  ): Promise<ProductDetailFetchResult> {
    try {
      const response = await productApi.getById(id, signal);
      const raw = extractSingleProduct(response.data);
      return { product: raw ? normalizeProduct(raw, 0) : null };
    } catch (primaryError: unknown) {
      if (signal?.aborted) {
        return { product: null, error: 'Request aborted' };
      }
      try {
        const fallbackRes = await axios.get(
          `${RENDER_FALLBACK_BASE_URL}${API_ENDPOINTS.PRODUCT_BY_ID(id)}`,
          { signal, timeout: 10000 }
        );
        const raw = extractSingleProduct(fallbackRes.data);
        return { product: raw ? normalizeProduct(raw, 0) : null };
      } catch (secondaryError: unknown) {
        const message =
          secondaryError instanceof Error
            ? secondaryError.message
            : primaryError instanceof Error
              ? primaryError.message
              : 'Unable to reach FakeShopAPI';
        return {
          product: null,
          error: message,
        };
      }
    }
  },
};
