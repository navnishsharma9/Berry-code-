import { useEffect, useRef } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { AuthForm } from './AuthForm';

export function AuthModal() {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const authModalOpen = useAuthStore((state) => state.authModalOpen);
  const authModalMode = useAuthStore((state) => state.authModalMode);
  const closeAuthModal = useAuthStore((state) => state.closeAuthModal);
  const setAuthModalMode = useAuthStore((state) => state.setAuthModalMode);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (authModalOpen && !dialog.open) {
      dialog.showModal();
    } else if (!authModalOpen && dialog.open) {
      dialog.close();
    }
  }, [authModalOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      closeAuthModal();
    };

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);

    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, [closeAuthModal]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="auth-modal-title"
      {...({ closedby: 'any' } as Record<string, string>)}
      className="auth-dialog m-auto w-[min(92vw,440px)] rounded-3xl border border-stone-200 bg-white p-6 text-stone-900 shadow-2xl sm:p-8"
    >
      <div className="flex justify-end">
        <button
          type="button"
          onClick={closeAuthModal}
          aria-label="Close authentication modal"
          className="flex h-9 w-9 items-center justify-center rounded-full text-stone-400 transition hover:bg-stone-100 hover:text-stone-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-stone-900"
        >
          <svg
            aria-hidden="true"
            className="h-5 w-5"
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

      <AuthForm
        mode={authModalMode}
        onModeChange={setAuthModalMode}
        onSuccess={closeAuthModal}
        autoFocusFirstField={authModalOpen}
        headingId="auth-modal-title"
      />
    </dialog>
  );
}
