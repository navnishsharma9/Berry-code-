import { useState, type FormEvent } from 'react';
import {
  CardElement,
  Elements,
  useElements,
  useStripe,
} from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useAuthStore } from '../store/useAuthStore';
import { useCartStore } from '../store/useCartStore';
import { formatCurrency } from '../utils/format';

const stripePublishableKey =
  import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY ||
  'pk_test_TYooMQauvdEDq54NiTphI7jx';

const stripePromise = loadStripe(stripePublishableKey);

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      color: '#1c1917',
      fontFamily: '"Plus Jakarta Sans", -apple-system, sans-serif',
      fontSize: '14px',
      fontSmoothing: 'antialiased',
      '::placeholder': {
        color: '#a8a29e',
      },
    },
    invalid: {
      color: '#b91c1c',
      iconColor: '#b91c1c',
    },
  },
  hidePostalCode: true,
};

interface CheckoutFormInnerProps {
  total: number;
}

function CheckoutFormInner({ total }: CheckoutFormInnerProps) {
  const stripe = useStripe();
  const elements = useElements();
  const checkout = useCartStore((state) => state.checkout);
  const user = useAuthStore((state) => state.user);
  const openAuthModal = useAuthStore((state) => state.openAuthModal);

  const [cardholderName, setCardholderName] = useState(
    user ? `${user.firstName} ${user.lastName}`.trim() : ''
  );
  const [email, setEmail] = useState(user?.email ?? '');
  const [cardComplete, setCardComplete] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) {
      openAuthModal('login');
      return;
    }

    if (!stripe || !elements) {
      setErrorMessage('Stripe is still initializing. Please try again.');
      return;
    }

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) {
      setErrorMessage('Card input could not be found.');
      return;
    }

    if (!cardholderName.trim()) {
      setErrorMessage('Please enter the cardholder name.');
      return;
    }

    setProcessing(true);
    setErrorMessage(null);

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card: cardElement,
      billing_details: {
        name: cardholderName.trim(),
        email: email.trim() || undefined,
      },
    });

    if (error) {
      setErrorMessage(error.message ?? 'Card validation failed.');
      setProcessing(false);
      return;
    }

    checkout({
      paymentMethodId: paymentMethod.id,
      brand: paymentMethod.card?.brand ?? 'card',
      last4: paymentMethod.card?.last4 ?? '4242',
      amountPaid: total,
      cardholderName: cardholderName.trim(),
      email: email.trim(),
    });
    setProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4 border-t border-stone-200 pt-5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
          Card Payment
        </span>
        <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-[11px] font-medium text-stone-600">
          Stripe Test Mode
        </span>
      </div>

      <div className="space-y-3">
        <div>
          <label
            htmlFor="billing-name"
            className="mb-1 block text-xs font-medium text-stone-600"
          >
            Cardholder name
          </label>
          <input
            id="billing-name"
            type="text"
            required
            value={cardholderName}
            onChange={(e) => setCardholderName(e.target.value)}
            placeholder="Alex Morgan"
            className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-400 focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="billing-email"
            className="mb-1 block text-xs font-medium text-stone-600"
          >
            Receipt email
          </label>
          <input
            id="billing-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@example.com"
            className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-400 focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <span className="mb-1 block text-xs font-medium text-stone-600">
            Card details
          </span>
          <div className="rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-3 transition-colors focus-within:border-stone-400 focus-within:bg-white">
            <CardElement
              options={CARD_ELEMENT_OPTIONS}
              onChange={(event) => {
                setCardComplete(event.complete);
                setErrorMessage(event.error?.message ?? null);
              }}
            />
          </div>
          <p className="mt-1.5 text-[11px] text-stone-400">
            Test card: <code className="font-mono text-stone-600">4242 4242 4242 4242</code> • Any future date &amp; CVC
          </p>
        </div>
      </div>

      {errorMessage && (
        <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
          {errorMessage}
        </p>
      )}

      {!user ? (
        <button
          type="button"
          onClick={() => openAuthModal('login')}
          className="w-full rounded-full bg-stone-900 py-3.5 text-sm font-semibold text-white transition hover:bg-stone-800 active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
        >
          Sign in to Checkout — {formatCurrency(total)}
        </button>
      ) : (
        <button
          type="submit"
          disabled={!stripe || processing || !cardComplete}
          className="w-full rounded-full bg-stone-900 py-3.5 text-sm font-semibold text-white transition hover:bg-stone-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
        >
          {processing ? 'Processing payment...' : `Pay ${formatCurrency(total)}`}
        </button>
      )}
    </form>
  );
}

export function StripeCheckoutForm({ total }: { total: number }) {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutFormInner total={total} />
    </Elements>
  );
}
