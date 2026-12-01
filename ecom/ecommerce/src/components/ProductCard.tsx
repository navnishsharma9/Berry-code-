import { Link } from 'react-router-dom';
import type { Product } from '../types/product.type';
import { useCartStore } from '../store/useCartStore';
import { formatCurrency } from '../utils/format';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addToCart = useCartStore((state) => state.addToCart);

  const detailUrl = `/products/${encodeURIComponent(product.id)}`;

  return (
    <article className="card-shell group flex flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-[0_14px_34px_-16px_rgba(28,25,23,0.18)] focus-within:ring-2 focus-within:ring-stone-900/20">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-stone-100">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-stone-700 backdrop-blur-sm">
          {product.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3 p-4 sm:p-5">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
            <span className="truncate font-medium">
              {product.brand ?? 'Atelier'}
            </span>
            <span className="inline-flex items-center gap-1 font-medium text-stone-700">
              <svg
                aria-hidden="true"
                className="h-3.5 w-3.5 fill-amber-500 text-amber-500"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {product.rating.rate.toFixed(1)}
            </span>
          </div>

          <h3 className="text-base font-semibold leading-snug text-stone-900">
            <Link
              to={detailUrl}
              className="card-link line-clamp-1 focus:outline-none"
            >
              {product.title}
            </Link>
          </h3>

          <p className="line-clamp-2 text-xs leading-relaxed text-stone-500">
            {product.description}
          </p>
        </div>

        <footer className="flex items-center justify-between gap-3 pt-2 border-t border-stone-100">
          <span className="text-base font-semibold tracking-tight text-stone-900 tabular-nums">
            {formatCurrency(product.price)}
          </span>

          <button
            type="button"
            onClick={() => addToCart(product, 1)}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-stone-900 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-stone-800 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
          >
            <svg
              aria-hidden="true"
              className="h-3.5 w-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4v16m8-8H4"
              />
            </svg>
            Add
          </button>
        </footer>
      </div>
    </article>
  );
}
