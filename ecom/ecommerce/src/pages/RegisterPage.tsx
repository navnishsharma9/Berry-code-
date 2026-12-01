import { Navigate, useNavigate } from 'react-router-dom';
import { AuthForm } from '../components/AuthForm';
import { useAuthStore } from '../store/useAuthStore';

export function RegisterPage() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);

  if (user) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6 sm:py-16">
      <div className="rounded-3xl border border-stone-200/80 bg-white p-6 shadow-sm sm:p-8">
        <AuthForm
          mode="register"
          onModeChange={(nextMode) => {
            if (nextMode === 'login') navigate('/login');
          }}
          onSuccess={() => navigate('/')}
          autoFocusFirstField
          headingId="register-page-title"
        />
      </div>
    </div>
  );
}
