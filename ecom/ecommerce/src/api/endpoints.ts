export const API_ENDPOINTS = {
  LOGIN_USER: 'users/auth/login',
  GET_USER: 'users/profile',
  PRODUCTS: 'products',
  PRODUCT_BY_ID: (id: string | number) => `products/${id}`,
  CATEGORIES: 'products/categories',
} as const;
