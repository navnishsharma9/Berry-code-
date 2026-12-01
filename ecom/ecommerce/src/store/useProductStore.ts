import { create } from 'zustand';
import { productService } from '../services/product.service';
import type { Product } from '../types/product.type';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating-desc';

interface ProductState {
  products: Product[];
  loading: boolean;
  apiError?: string;
  selectedProduct: Product | null;
  detailLoading: boolean;
  searchQuery: string;
  selectedCategory: string;
  sortBy: SortOption;
  fetchProducts: (signal?: AbortSignal) => Promise<void>;
  fetchProductById: (id: string, signal?: AbortSignal) => Promise<void>;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string) => void;
  setSortBy: (sort: SortOption) => void;
  resetFilters: () => void;
}

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  loading: true,
  apiError: undefined,
  selectedProduct: null,
  detailLoading: false,
  searchQuery: '',
  selectedCategory: 'All',
  sortBy: 'featured',

  fetchProducts: async (signal) => {
    set({ loading: true, apiError: undefined });
    const result = await productService.getProducts(signal);
    if (signal?.aborted) return;
    set({
      products: result.products,
      apiError: result.error,
      loading: false,
    });
  },

  fetchProductById: async (id, signal) => {
    const cached = get().products.find((item) => item.id === id) ?? null;
    set({
      selectedProduct: cached,
      detailLoading: !cached,
    });

    const result = await productService.getProductById(id, signal);
    if (signal?.aborted) return;

    set((state) => ({
      selectedProduct: result.product ?? state.selectedProduct,
      detailLoading: false,
    }));
  },

  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setSelectedCategory: (selectedCategory) => set({ selectedCategory }),
  setSortBy: (sortBy) => set({ sortBy }),
  resetFilters: () => set({ selectedCategory: 'All', searchQuery: '' }),
}));
