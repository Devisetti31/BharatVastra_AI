import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider, useCart } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import QuickViewModal from './components/QuickViewModal';
import Home from './pages/Home';
import Collections from './pages/Collections';
import Mens from './pages/Mens';
import Womens from './pages/Womens';
import Kids from './pages/Kids';
import OffersPage from './pages/OffersPage';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import SpinWin from './pages/SpinWin/SpinWin';
import FloatingSpinButton from './components/FloatingSpinButton/FloatingSpinButton';
import { CheckCircle2 } from 'lucide-react';

function ToastBanner() {
  const { toastMessage } = useCart();
  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-24 right-5 z-50 bg-[#292522] text-[#FFF4DF] px-4 py-3 rounded-xl shadow-xl border border-[#E7B83D] flex items-center gap-2.5 text-xs sm:text-sm font-medium max-w-sm"
    >
      <CheckCircle2 className="w-4 h-4 text-[#E7B83D] shrink-0" />
      <span>{toastMessage}</span>
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-[#FFF4DF] text-[#292522]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/collections" element={<Collections />} />
              <Route path="/mens" element={<Mens />} />
              <Route path="/womens" element={<Womens />} />
              <Route path="/kids" element={<Kids />} />
              <Route path="/offers" element={<OffersPage />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/spin-win" element={<SpinWin />} />
            </Routes>
          </main>
          <Footer />
          <QuickViewModal />
          <FloatingSpinButton />
          <ToastBanner />
        </div>
      </Router>
    </CartProvider>
  );
}
