import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { StripeCheckoutForm } from '../components/StripeCheckoutForm';
import { useCartStore } from '../store/useCartStore';
import { formatCurrency } from '../utils/format';

export function CartPage() {
  const navigate = useNavigate();
  const items = useCartStore((state) => state.items);
  const promoInput = useCartStore((state) => state.promoInput);
  const discountRate = useCartStore((state) => state.discountRate);
  const promoFeedback = useCartStore((state) => state.promoFeedback);
  const orderPlaced = useCartStore((state) => state.orderPlaced);
  const lastPayment = useCartStore((state) => state.lastPayment);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const clearCart = useCartStore((state) => state.clearCart);
  const setPromoInput = useCartStore((state) => state.setPromoInput);
  const applyPromo = useCartStore((state) => state.applyPromo);
  const resetOrderPlaced = useCartStore((state) => state.resetOrderPlaced);

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const discount = subtotal * discountRate;
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const shipping =
    discountedSubtotal === 0 || discountedSubtotal >= 100 ? 0 : 9.99;
  const tax = discountedSubtotal * 0.08;
  const total = discountedSubtotal + shipping + tax;

  const handleApplyPromo = (e: FormEvent) => {
    e.preventDefault();
    applyPromo();
  };

  if (orderPlaced) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <svg
            aria-hidden="true"
            className="h-7 w-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h1 className="font-serif-display text-4xl text-stone-950">
          Thank you for your order
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
          Your Stripe test payment was processed and your order is confirmed.
        </p>
        {lastPayment && (
          <dl className="mx-auto mt-6 max-w-sm space-y-2 rounded-2xl border border-stone-200 bg-white p-5 text-left text-xs sm:text-sm">
            <div className="flex justify-between text-stone-600">
              <dt>Amount Paid</dt>
              <dd className="font-semibold text-stone-900 tabular-nums">
                {formatCurrency(lastPayment.amountPaid)}
              </dd>
            </div>
            <div className="flex justify-between text-stone-600">
              <dt>Card</dt>
              <dd className="font-medium uppercase text-stone-900">
                {lastPayment.brand} •••• {lastPayment.last4}
              </dd>
            </div>
            <div className="flex justify-between gap-4 text-stone-600">
              <dt>PaymentMethod</dt>
              <dd className="truncate font-mono text-xs text-stone-800">
                {lastPayment.paymentMethodId}
              </dd>
            </div>
          </dl>
        )}
        <button
          type="button"
          onClick={() => {
            resetOrderPlaced();
            navigate('/');
          }}
          className="mt-8 rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-stone-800"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-400">
          <svg
            aria-hidden="true"
            className="h-7 w-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.6}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
            />
          </svg>
        </div>
        <h1 className="font-serif-display text-4xl text-stone-950">
          Your cart is empty
        </h1>
        <p className="mt-3 text-sm text-stone-500 sm:text-base">
          Explore the collection to add thoughtfully crafted pieces to your bag.
        </p>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="mt-7 rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-stone-800"
        >
          Explore Collection
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4 border-b border-stone-200 pb-5">
        <div>
          <h1 className="font-serif-display text-3xl text-stone-950 sm:text-4xl">
            Shopping Cart
          </h1>
          <p className="mt-1 text-sm text-stone-500">
            {items.length} {items.length === 1 ? 'item' : 'items'} in your bag
          </p>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="text-xs font-medium text-stone-500 underline underline-offset-4 transition hover:text-stone-900 sm:text-sm"
        >
          Clear Cart
        </button>
      </div>

      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <ul className="divide-y divide-stone-200 rounded-3xl border border-stone-200/80 bg-white px-5 sm:px-7 lg:col-span-8">
          {items.map(({ product, quantity }) => (
            <li
              key={product.id}
              className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4 sm:gap-5">
                <button
                  type="button"
                  onClick={() =>
                    navigate(`/products/${encodeURIComponent(product.id)}`)
                  }
                  className="h-24 w-20 shrink-0 overflow-hidden rounded-2xl bg-stone-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-stone-900"
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-full w-full object-cover"
                  />
                </button>

                <div className="space-y-1">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-stone-400">
                    {product.category}
                  </span>
                  <h2 className="text-base font-semibold text-stone-900">
                    <button
                      type="button"
                      onClick={() =>
                        navigate(`/products/${encodeURIComponent(product.id)}`)
                      }
                      className="text-left hover:underline"
                    >
                      {product.title}
                    </button>
                  </h2>
                  <p className="text-sm text-stone-500 tabular-nums">
                    {formatCurrency(product.price)} each
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <div className="inline-flex items-center rounded-full border border-stone-200 bg-stone-50 p-1">
                  <button
                    type="button"
                    onClick={() => updateQuantity(product.id, quantity - 1)}
                    aria-label={`Decrease quantity of ${product.title}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-stone-700 transition hover:bg-white hover:shadow-sm"
                  >
                    −
                  </button>
                  <span className="w-9 text-center text-sm font-semibold tabular-nums text-stone-900">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(product.id, quantity + 1)}
                    aria-label={`Increase quantity of ${product.title}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-stone-700 transition hover:bg-white hover:shadow-sm"
                  >
                    +
                  </button>
                </div>

                <span className="min-w-[5rem] text-right text-base font-semibold text-stone-900 tabular-nums">
                  {formatCurrency(product.price * quantity)}
                </span>

                <button
                  type="button"
                  onClick={() => removeFromCart(product.id)}
                  aria-label={`Remove ${product.title} from cart`}
                  className="rounded-full p-2 text-stone-400 transition hover:bg-stone-100 hover:text-stone-700"
                >
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </li>
          ))}
        </ul>

        <aside className="rounded-3xl border border-stone-200/80 bg-white p-6 sm:p-7 lg:col-span-4">
          <h2 className="font-serif-display text-2xl text-stone-950">
            Order Summary
          </h2>

          <form onSubmit={handleApplyPromo} className="mt-5 flex gap-2">
            <label htmlFor="promo-code" className="visually-hidden">
              Promo code
            </label>
            <input
              id="promo-code"
              type="text"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              placeholder="Promo code (WELCOME10)"
              className="w-full rounded-full border border-stone-200 bg-stone-50 px-4 py-2 text-xs text-stone-900 placeholder:text-stone-400 focus:border-stone-400 focus:bg-white focus:outline-none sm:text-sm"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-900 transition hover:bg-stone-50"
            >
              Apply
            </button>
          </form>
          {promoFeedback && (
            <p className="mt-2 text-xs font-medium text-stone-600">
              {promoFeedback}
            </p>
          )}

          <dl className="mt-6 space-y-3 border-t border-stone-200 pt-5 text-sm">
            <div className="flex justify-between text-stone-600">
              <dt>Subtotal</dt>
              <dd className="font-medium text-stone-900 tabular-nums">
                {formatCurrency(subtotal)}
              </dd>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-emerald-700">
                <dt>Discount (10%)</dt>
                <dd className="font-medium tabular-nums">
                  −{formatCurrency(discount)}
                </dd>
              </div>
            )}
            <div className="flex justify-between text-stone-600">
              <dt>Shipping</dt>
              <dd className="font-medium text-stone-900 tabular-nums">
                {shipping === 0 ? 'Complimentary' : formatCurrency(shipping)}
              </dd>
            </div>
            <div className="flex justify-between text-stone-600">
              <dt>Estimated Tax (8%)</dt>
              <dd className="font-medium text-stone-900 tabular-nums">
                {formatCurrency(tax)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-stone-200 pt-3 text-base font-semibold text-stone-950">
              <dt>Total</dt>
              <dd className="tabular-nums">{formatCurrency(total)}</dd>
            </div>
          </dl>

          <StripeCheckoutForm total={total} />

          <button
            type="button"
            onClick={() => navigate('/')}
            className="mt-3 w-full rounded-full py-2.5 text-xs font-medium text-stone-600 transition hover:text-stone-900"
          >
            Continue Shopping
          </button>
        </aside>
      </div>
    </div>
  );
}
