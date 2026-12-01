import { useEffect } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { AuthModal } from './components/AuthModal';
import { Navbar } from './components/Navbar';
import { Toast } from './components/Toast';
import { CartPage } from './pages/CartPage';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { RegisterPage } from './pages/RegisterPage';
import { useProductStore } from './store/useProductStore';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function StorefrontShell() {
  const fetchProducts = useProductStore((state) => state.fetchProducts);

  useEffect(() => {
    const controller = new AbortController();
    void fetchProducts(controller.signal);
    return () => controller.abort();
  }, [fetchProducts]);

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products/:id" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="mt-20 border-t border-stone-200/80 bg-white/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs text-stone-500 sm:flex-row sm:px-6 lg:px-8">
          <p className="font-serif-display text-lg text-stone-900">
            Kanso Atelier Store
          </p>
          <p>Powered by DummyJSON • Curated everyday essentials</p>
        </div>
      </footer>

      <AuthModal />
      <Toast />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <StorefrontShell />
    </BrowserRouter>
  );
}

export default App;
