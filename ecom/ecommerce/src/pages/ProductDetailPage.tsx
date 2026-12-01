import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { ProductCarousel } from '../components/ProductCarousel';
import { useCartStore } from '../store/useCartStore';
import { useProductStore } from '../store/useProductStore';
import { formatCurrency } from '../utils/format';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const productId = id ?? '';
  return <ProductDetailContent key={productId} productId={productId} />;
}

function ProductDetailContent({ productId }: { productId: string }) {
  const navigate = useNavigate();
  const addToCart = useCartStore((state) => state.addToCart);
  const products = useProductStore((state) => state.products);
  const selectedProduct = useProductStore((state) => state.selectedProduct);
  const detailLoading = useProductStore((state) => state.detailLoading);
  const fetchProductById = useProductStore((state) => state.fetchProductById);

  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    const controller = new AbortController();
    void fetchProductById(productId, controller.signal);
    return () => controller.abort();
  }, [productId, fetchProductById]);

  const product =
    selectedProduct?.id === productId
      ? selectedProduct
      : products.find((item) => item.id === productId) ?? null;

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter(
        (item) =>
          item.id !== product.id &&
          (item.category === product.category || products.length <= 4)
      )
      .slice(0, 4);
  }, [products, product]);

  if (detailLoading && !product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="aspect-[4/5] w-full animate-pulse rounded-3xl bg-stone-200" />
          <div className="space-y-4 py-4">
            <div className="h-4 w-24 animate-pulse rounded bg-stone-200" />
            <div className="h-10 w-3/4 animate-pulse rounded bg-stone-200" />
            <div className="h-7 w-28 animate-pulse rounded bg-stone-200" />
            <div className="h-28 w-full animate-pulse rounded bg-stone-100" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-serif-display text-4xl text-stone-900">
          Product not found
        </h1>
        <p className="mt-3 text-sm text-stone-500">
          The item you are looking for may have been moved or removed.
        </p>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="mt-6 rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-stone-800"
        >
          Back to Collection
        </button>
      </div>
    );
  }

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-2 text-xs font-medium text-stone-500 sm:text-sm">
          <li>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="transition hover:text-stone-900"
            >
              Collection
            </button>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-stone-500">{product.category}</li>
          <li aria-hidden="true">/</li>
          <li className="truncate font-semibold text-stone-900">
            {product.title}
          </li>
        </ol>
      </nav>

      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-6">
          <ProductCarousel
            key={product.id}
            images={product.images}
            title={product.title}
          />
        </div>

        <div className="space-y-6 lg:col-span-6 lg:pl-4">
          <div className="space-y-3 border-b border-stone-200 pb-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium uppercase tracking-wider text-stone-700">
                {product.category}
              </span>
              {product.brand && (
                <span className="text-xs font-medium text-stone-500">
                  by {product.brand}
                </span>
              )}
            </div>

            <h1 className="font-serif-display text-3xl leading-tight tracking-tight text-stone-950 sm:text-4xl lg:text-5xl">
              {product.title}
            </h1>

            <div className="flex items-center gap-4 pt-1">
              <span className="text-2xl font-semibold tracking-tight text-stone-900 tabular-nums sm:text-3xl">
                {formatCurrency(product.price)}
              </span>

              <div className="flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-medium text-stone-700">
                <svg
                  aria-hidden="true"
                  className="h-3.5 w-3.5 fill-amber-500 text-amber-500"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span>{product.rating.rate.toFixed(1)}</span>
                <span className="text-stone-400">
                  ({product.rating.count} reviews)
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">
              Overview
            </h2>
            <p className="text-sm leading-relaxed text-stone-600 sm:text-base">
              {product.description}
            </p>
          </div>

          <div className="space-y-4 rounded-2xl border border-stone-200/90 bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-stone-700">
                Quantity
              </span>
              <div className="inline-flex items-center rounded-full border border-stone-200 bg-stone-50 p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-stone-700 transition hover:bg-white hover:shadow-sm"
                >
                  −
                </button>
                <span className="w-10 text-center text-sm font-semibold tabular-nums text-stone-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-stone-700 transition hover:bg-white hover:shadow-sm"
                >
                  +
                </button>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => addToCart(product, quantity)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-stone-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-stone-800 active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
              >
                Add to Cart
              </button>
              <button
                type="button"
                onClick={handleBuyNow}
                className="flex w-full items-center justify-center rounded-full border border-stone-300 bg-white px-6 py-3.5 text-sm font-semibold text-stone-900 transition hover:bg-stone-50 active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
              >
                Buy Now
              </button>
            </div>
          </div>

          <ul className="grid gap-3 text-xs text-stone-600 sm:grid-cols-2 sm:text-sm">
            <li className="flex items-center gap-2.5 rounded-xl border border-stone-200/70 bg-white/70 px-3.5 py-3">
              <span className="h-2 w-2 rounded-full bg-emerald-600" />
              Complimentary shipping over $100
            </li>
            <li className="flex items-center gap-2.5 rounded-xl border border-stone-200/70 bg-white/70 px-3.5 py-3">
              <span className="h-2 w-2 rounded-full bg-stone-800" />
              30-day effortless returns
            </li>
          </ul>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="mt-16 border-t border-stone-200 pt-12">
          <div className="mb-6 flex items-baseline justify-between">
            <h2 className="font-serif-display text-2xl text-stone-950 sm:text-3xl">
              You may also like
            </h2>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="text-sm font-medium text-stone-600 underline underline-offset-4 hover:text-stone-900"
            >
              View all
            </button>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
