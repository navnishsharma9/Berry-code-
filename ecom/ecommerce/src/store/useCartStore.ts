import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Product } from '../types/product.type';

export interface PaymentReceipt {
  paymentMethodId: string;
  brand: string;
  last4: string;
  amountPaid: number;
  cardholderName: string;
  email: string;
}

interface CartState {
  items: CartItem[];
  toastMessage: string | null;
  promoInput: string;
  discountRate: number;
  promoFeedback: string | null;
  orderPlaced: boolean;
  lastPayment: PaymentReceipt | null;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  dismissToast: () => void;
  setPromoInput: (value: string) => void;
  applyPromo: () => void;
  checkout: (receipt: PaymentReceipt) => void;
  resetOrderPlaced: () => void;
}

let toastTimer: ReturnType<typeof setTimeout> | null = null;

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      toastMessage: null,
      promoInput: '',
      discountRate: 0,
      promoFeedback: null,
      orderPlaced: false,
      lastPayment: null,

      addToCart: (product, quantity = 1) => {
        const safeQty = Math.max(1, quantity);
        set((state) => {
          const existing = state.items.find(
            (item) => item.product.id === product.id
          );
          const nextItems = existing
            ? state.items.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + safeQty }
                  : item
              )
            : [...state.items, { product, quantity: safeQty }];

          return {
            items: nextItems,
            toastMessage: `Added "${product.title}" to cart`,
            orderPlaced: false,
            lastPayment: null,
          };
        });

        if (toastTimer !== null) {
          clearTimeout(toastTimer);
        }
        toastTimer = setTimeout(() => {
          set({ toastMessage: null });
          toastTimer = null;
        }, 2800);
      },

      removeFromCart: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        })),

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId);
          return;
        }
        set((state) => ({
          items: state.items.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item
          ),
        }));
      },

      clearCart: () => set({ items: [] }),

      dismissToast: () => {
        if (toastTimer !== null) {
          clearTimeout(toastTimer);
          toastTimer = null;
        }
        set({ toastMessage: null });
      },

      setPromoInput: (promoInput) => set({ promoInput }),

      applyPromo: () => {
        const code = get().promoInput.trim().toUpperCase();
        if (code === 'WELCOME10') {
          set({
            discountRate: 0.1,
            promoFeedback: 'WELCOME10 applied — 10% off your order.',
          });
        } else if (!code) {
          set({ discountRate: 0, promoFeedback: null });
        } else {
          set({
            discountRate: 0,
            promoFeedback: 'Try code WELCOME10 for 10% off.',
          });
        }
      },

      checkout: (receipt) =>
        set({
          items: [],
          promoInput: '',
          discountRate: 0,
          promoFeedback: null,
          orderPlaced: true,
          lastPayment: receipt,
        }),

      resetOrderPlaced: () => set({ orderPlaced: false, lastPayment: null }),
    }),
    {
      name: 'kanso_ecom_cart_v1',
      partialize: (state) => ({ items: state.items }),
    }
  )
);
