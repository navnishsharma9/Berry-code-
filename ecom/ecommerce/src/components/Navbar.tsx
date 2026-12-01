import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { useCartStore } from '../store/useCartStore';
import { useProductStore } from '../store/useProductStore';

export function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const searchQuery = useProductStore((state) => state.searchQuery);
  const setSearchQuery = useProductStore((state) => state.setSearchQuery);
  const totalItems = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[#FAFAF8]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex items-center gap-2.5 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-stone-900 text-sm font-semibold tracking-wider text-stone-50 transition-transform duration-200 group-hover:scale-105">
            K
          </span>
          <div className="flex flex-col">
            <span className="font-serif-display text-2xl leading-none tracking-tight text-stone-900">
              Kanso
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-stone-500">
              Atelier Store
            </span>
          </div>
        </Link>

        <div className="hidden flex-1 max-w-md md:block">
          <label htmlFor="store-search" className="visually-hidden">
            Search products
          </label>
          <div className="relative">
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              id="store-search"
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (pathname !== '/') {
                  navigate('/');
                }
              }}
              placeholder="Search coats, audio, ceramics..."
              className="w-full rounded-full border border-stone-200 bg-white py-2 pl-10 pr-4 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:border-stone-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-900/15"
            />
          </div>
        </div>

        <nav aria-label="Primary" className="flex items-center gap-2 sm:gap-4">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `relative px-2 py-1.5 text-sm font-medium transition-colors rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 ${
                isActive
                  ? 'text-stone-950 after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:rounded-full after:bg-stone-900'
                  : 'text-stone-600 hover:text-stone-900'
              }`
            }
          >
            Collection
          </NavLink>

          {user ? (
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="hidden items-center gap-2 rounded-full border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 sm:inline-flex">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-stone-900 text-[10px] font-semibold uppercase text-white">
                  {user.firstName?.[0] ?? user.username[0]}
                </span>
                {user.firstName || user.username}
              </span>
              <button
                type="button"
                onClick={logout}
                className="rounded-full px-2.5 py-1.5 text-xs font-medium text-stone-600 transition hover:bg-stone-100 hover:text-stone-900 sm:text-sm"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1 sm:gap-2">
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `relative px-2 py-1.5 text-sm font-medium transition-colors rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 ${
                    isActive
                      ? 'text-stone-950 after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:rounded-full after:bg-stone-900'
                      : 'text-stone-600 hover:text-stone-900'
                  }`
                }
              >
                Login
              </NavLink>
              <NavLink
                to="/register"
                className={({ isActive }) =>
                  `hidden sm:inline-flex relative px-2 py-1.5 text-sm font-medium transition-colors rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 ${
                    isActive
                      ? 'text-stone-950 after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:rounded-full after:bg-stone-900'
                      : 'text-stone-600 hover:text-stone-900'
                  }`
                }
              >
                Register
              </NavLink>
            </div>
          )}

          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `relative inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 ${
                isActive
                  ? 'border-stone-900 bg-stone-900 text-white shadow-sm'
                  : 'border-stone-200 bg-white text-stone-800 hover:border-stone-300 hover:bg-stone-50'
              }`
            }
          >
            {({ isActive }) => (
              <>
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
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                <span>Cart</span>
                <span
                  className={`inline-flex min-w-[1.25rem] items-center justify-center rounded-full px-1.5 py-0.5 text-xs font-semibold tabular-nums ${
                    isActive
                      ? 'bg-white text-stone-900'
                      : 'bg-stone-900 text-white'
                  }`}
                >
                  {totalItems}
                </span>
              </>
            )}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
