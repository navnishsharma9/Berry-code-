import { useId, useState, type FormEvent } from 'react';
import { type AuthMode, useAuthStore } from '../store/useAuthStore';

interface AuthFormProps {
  mode: AuthMode;
  onModeChange: (mode: AuthMode) => void;
  onSuccess?: () => void;
  autoFocusFirstField?: boolean;
  headingId?: string;
}

export function AuthForm({
  mode,
  onModeChange,
  onSuccess,
  autoFocusFirstField = false,
  headingId,
}: AuthFormProps) {
  const uid = useId();
  const login = useAuthStore((state) => state.login);
  const register = useAuthStore((state) => state.register);
  const authLoading = useAuthStore((state) => state.authLoading);
  const authError = useAuthStore((state) => state.authError);
  const clearAuthError = useAuthStore((state) => state.clearAuthError);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (mode === 'login') {
      const ok = await login({
        username: username.trim(),
        password,
      });
      if (ok) onSuccess?.();
    } else {
      const ok = await register({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        username: username.trim(),
        email: email.trim(),
        password,
      });
      if (ok) onSuccess?.();
    }
  };

  const handleFillDemo = () => {
    clearAuthError();
    onModeChange('login');
    setUsername('emilys');
    setPassword('emilyspass');
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-500">
          Kanso Account
        </p>
        <h1
          id={headingId}
          className="font-serif-display text-3xl leading-tight text-stone-950 sm:text-4xl"
        >
          {mode === 'login' ? 'Sign in to continue' : 'Create your account'}
        </h1>
        <p className="text-sm text-stone-500">
          {mode === 'login'
            ? 'Access your account to complete checkout and manage orders.'
            : 'Register with DummyJSON to sign in and complete your order.'}
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Authentication mode"
        className="grid grid-cols-2 rounded-full border border-stone-200 bg-stone-100 p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'login'}
          onClick={() => onModeChange('login')}
          className={`rounded-full py-2 text-xs font-semibold transition sm:text-sm ${
            mode === 'login'
              ? 'bg-white text-stone-950 shadow-sm'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          Login
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'register'}
          onClick={() => onModeChange('register')}
          className={`rounded-full py-2 text-xs font-semibold transition sm:text-sm ${
            mode === 'register'
              ? 'bg-white text-stone-950 shadow-sm'
              : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          Register
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === 'register' && (
          <>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={`${uid}-first`}
                  className="mb-1 block text-xs font-medium text-stone-600"
                >
                  First name
                </label>
                <input
                  id={`${uid}-first`}
                  type="text"
                  required
                  autoFocus={autoFocusFirstField}
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Ava"
                  className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-400 focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor={`${uid}-last`}
                  className="mb-1 block text-xs font-medium text-stone-600"
                >
                  Last name
                </label>
                <input
                  id={`${uid}-last`}
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Reed"
                  className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-400 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor={`${uid}-email`}
                className="mb-1 block text-xs font-medium text-stone-600"
              >
                Email address
              </label>
              <input
                id={`${uid}-email`}
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ava@example.com"
                className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-400 focus:bg-white focus:outline-none"
              />
            </div>
          </>
        )}

        <div>
          <label
            htmlFor={`${uid}-username`}
            className="mb-1 block text-xs font-medium text-stone-600"
          >
            Username
          </label>
          <input
            id={`${uid}-username`}
            type="text"
            required
            autoFocus={autoFocusFirstField && mode === 'login'}
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder={mode === 'login' ? 'emilys' : 'avareed'}
            className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-400 focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor={`${uid}-password`}
            className="mb-1 block text-xs font-medium text-stone-600"
          >
            Password
          </label>
          <input
            id={`${uid}-password`}
            type="password"
            required
            autoComplete={
              mode === 'login' ? 'current-password' : 'new-password'
            }
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-400 focus:bg-white focus:outline-none"
          />
        </div>

        {authError && (
          <p
            role="alert"
            className="rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
          >
            {authError}
          </p>
        )}

        <button
          type="submit"
          disabled={authLoading}
          className="w-full rounded-full bg-stone-900 py-3.5 text-sm font-semibold text-white transition hover:bg-stone-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
        >
          {authLoading
            ? mode === 'login'
              ? 'Signing in...'
              : 'Creating account...'
            : mode === 'login'
              ? 'Sign In'
              : 'Create Account'}
        </button>
      </form>

      {mode === 'login' && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-stone-200/80 bg-stone-50 px-4 py-3 text-xs text-stone-600">
          <span>
            DummyJSON test user: <code className="font-mono font-semibold text-stone-900">emilys</code> /{' '}
            <code className="font-mono font-semibold text-stone-900">emilyspass</code>
          </span>
          <button
            type="button"
            onClick={handleFillDemo}
            className="rounded-full border border-stone-300 bg-white px-3 py-1 text-xs font-semibold text-stone-900 transition hover:bg-stone-100"
          >
            Fill Demo
          </button>
        </div>
      )}
    </div>
  );
}
