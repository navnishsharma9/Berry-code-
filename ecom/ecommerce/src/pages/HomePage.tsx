import { useMemo } from 'react';
import { ProductCard } from '../components/ProductCard';
import { type SortOption, useProductStore } from '../store/useProductStore';

export function HomePage() {
  const products = useProductStore((state) => state.products);
  const loading = useProductStore((state) => state.loading);
  const apiError = useProductStore((state) => state.apiError);
  const searchQuery = useProductStore((state) => state.searchQuery);
  const selectedCategory = useProductStore((state) => state.selectedCategory);
  const sortBy = useProductStore((state) => state.sortBy);
  const setSearchQuery = useProductStore((state) => state.setSearchQuery);
  const setSelectedCategory = useProductStore(
    (state) => state.setSelectedCategory
  );
  const setSortBy = useProductStore((state) => state.setSortBy);
  const resetFilters = useProductStore((state) => state.resetFilters);
  const fetchProducts = useProductStore((state) => state.fetchProducts);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category)));
    return ['All', ...unique];
  }, [products]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesQuery =
        !query ||
        product.title.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        (product.brand?.toLowerCase().includes(query) ?? false);
      return matchesCategory && matchesQuery;
    });

    const sorted = [...filtered];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating-desc') {
      sorted.sort((a, b) => b.rating.rate - a.rating.rate);
    }
    return sorted;
  }, [products, selectedCategory, searchQuery, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="relative overflow-hidden rounded-3xl bg-stone-900 px-6 py-12 text-stone-50 sm:px-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-amber-500/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-stone-500/15 blur-3xl"
        />
        <div className="relative max-w-2xl space-y-5">
          <p className="inline-flex items-center gap-2 rounded-full border border-stone-700 bg-stone-800/80 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-stone-300">
            Autumn / Winter Collection
          </p>
          <h1 className="font-serif-display text-4xl leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Thoughtfully crafted objects for everyday living.
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-stone-300 sm:text-base">
            Explore timeless apparel, precision audio, and tactile homeware
            sourced directly from our curated catalog.
          </p>
          <div className="pt-2">
            <a
              href="#catalog"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-stone-950 transition hover:bg-stone-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Browse Collection
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {apiError && !loading && (
        <div
          role="alert"
          className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50/80 px-4 py-3 text-xs text-red-900 sm:text-sm"
        >
          <span>
            Unable to load products from FakeShopAPI ({apiError}). Both
            configured FakeShopAPI hosts may be offline.
          </span>
          <button
            type="button"
            onClick={() => void fetchProducts()}
            className="rounded-full border border-red-300 bg-white px-3 py-1 text-xs font-semibold text-red-950 transition hover:bg-red-100"
          >
            Retry Live API
          </button>
        </div>
      )}

      <section id="catalog" className="mt-10 space-y-6">
        <div className="md:hidden">
          <label htmlFor="mobile-search" className="visually-hidden">
            Search products
          </label>
          <input
            id="mobile-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-full border border-stone-200 bg-white px-4 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-400 focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter by category"
            className="flex flex-wrap items-center gap-2"
          >
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-all sm:text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 ${
                    active
                      ? 'bg-stone-900 text-white shadow-sm'
                      : 'border border-stone-200 bg-white text-stone-600 hover:border-stone-300 hover:text-stone-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            <label
              htmlFor="sort-products"
              className="text-xs font-medium text-stone-500"
            >
              Sort
            </label>
            <select
              id="sort-products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-full border border-stone-200 bg-white px-3.5 py-2 text-xs font-medium text-stone-800 focus:border-stone-400 focus:outline-none sm:text-sm"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Top Rated</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div
            aria-label="Loading products"
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border border-stone-200 bg-white p-4"
              >
                <div className="aspect-[4/5] w-full animate-pulse rounded-xl bg-stone-200/80" />
                <div className="mt-4 h-4 w-3/4 animate-pulse rounded bg-stone-200/80" />
                <div className="mt-2 h-3 w-full animate-pulse rounded bg-stone-100" />
                <div className="mt-4 flex justify-between">
                  <div className="h-5 w-16 animate-pulse rounded bg-stone-200/80" />
                  <div className="h-8 w-16 animate-pulse rounded-full bg-stone-200/80" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-stone-300 bg-white px-6 py-16 text-center">
            <p className="font-serif-display text-2xl text-stone-900">
              No matching pieces found
            </p>
            <p className="mt-2 text-sm text-stone-500">
              Try clearing your search or selecting another category.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-full bg-stone-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-stone-800"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
