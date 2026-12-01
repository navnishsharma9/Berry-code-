import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';

export function Toast() {
  const toastMessage = useCartStore((state) => state.toastMessage);
  const dismissToast = useCartStore((state) => state.dismissToast);
  const navigate = useNavigate();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-2xl border border-stone-800 bg-stone-900 px-4 py-3 text-sm text-white shadow-xl"
    >
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-stone-950">
        <svg
          aria-hidden="true"
          className="h-3.5 w-3.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
          />
        </svg>
      </span>
      <span className="max-w-[220px] truncate font-medium">{toastMessage}</span>
      <button
        type="button"
        onClick={() => {
          dismissToast();
          navigate('/cart');
        }}
        className="ml-1 rounded-full bg-white/15 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-white/25"
      >
        View Cart
      </button>
    </div>
  );
}
