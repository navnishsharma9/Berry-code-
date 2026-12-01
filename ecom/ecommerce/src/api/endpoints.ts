export const API_ENDPOINTS = {
  LOGIN_USER: 'auth/login',
  REGISTER_USER: 'users/add',
  GET_USER: 'auth/me',
  PRODUCTS: 'products',
  PRODUCT_BY_ID: (id: string | number) => `products/${id}`,
  CATEGORIES: 'products/categories',
} as const;
