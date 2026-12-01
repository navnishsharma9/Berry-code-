export interface ProductRating {
  rate: number;
  count: number;
}

export interface Product {
  id: string;
  title: string;
  price: number;
  retailPrice?: number;
  description: string;
  category: string;
  image: string;
  images: string[];
  brand?: string;
  stock?: number;
  rating: ProductRating;
}

export interface RawApiProduct {
  id?: string | number;
  _id?: string;
  title?: string;
  name?: string;
  price?: number | string;
  retail_price?: number | string;
  discounted_price?: number | string;
  description?: string;
  category?: string | string[] | { name?: string };
  image?: string;
  images?: string[];
  thumbnail?: string;
  brand?: string;
  stock?: number;
  rating?: number | { rate?: number; count?: number };
  reviews?: Array<{ rating?: number; comment?: string }>;
  reviewsCount?: number;
}

export interface ProductsFetchResult {
  products: Product[];
  error?: string;
}

export interface ProductDetailFetchResult {
  product: Product | null;
  error?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
