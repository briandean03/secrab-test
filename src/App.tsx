import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { QueryClient, QueryClientProvider } from 'react-query';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { CurrencyProvider } from './context/CurrencyContext';
import { ProductProvider } from './context/ProductContext';
import { SearchProvider } from './context/SearchContext';
import { WishlistProvider } from './context/WishlistContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Marketplace from './pages/Marketplace';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import VendorDashboard from './pages/VendorDashboard';
import OrderStatus from './pages/OrderStatus';
import OrderListPage from './pages/Order';
import OrdersPage from './pages/OrdersPage';
import PartRequestPopup from './components/PartRequestPopup';
import ProtectedRoute from './components/auth/ProtectedRoute';
import TermsOfService from './pages/TermsOfService';
import Privacy from './pages/Privacy';
import About from './pages/About';

import { Elements } from '@stripe/react-stripe-js';
import { getStripe } from './services/api/stripe';
import { STRIPE_CONFIG } from './config/stripe';

import ScrollToTop from './components/ScrollToTop';
import OrderDetailsPage from './pages/OrderDetailsPage';
import OrderReturnPage from './pages/OrderReturnPage';
import Profile from './pages/Profile';
import VendorLogin from './pages/VendorLogin';
import EmailVerify from './pages/EmailVerify';
import ResetPassword from './pages/ResetPassword';

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ProductProvider>
        <SearchProvider>
          <ThemeProvider>
            <LanguageProvider>
              <CurrencyProvider>
                <WishlistProvider>
                <Elements stripe={getStripe()} options={{ appearance: STRIPE_CONFIG.appearance }}>
                  <Router>
                    <ScrollToTop />
                    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
                      <Navbar />
                      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-[calc(100vh-446px)] pt-24">
                        <Routes>
                          <Route path="/" element={<Marketplace />} />
                          <Route path="/product/:id" element={<ProductDetails />} />
                          <Route path="/cart" element={<Cart />} />
                          <Route path="/checkout" element={
                            <ProtectedRoute>
                              <Checkout />
                            </ProtectedRoute>
                          } />
                          <Route path="/orders" element={
                            <ProtectedRoute>
                              <OrdersPage />
                            </ProtectedRoute>
                          } />
                          <Route path="/order/:id" element={
                            <ProtectedRoute>
                              <OrderDetailsPage />
                            </ProtectedRoute>
                          } />
                          <Route path="/order/:orderId/return" element={
                            <ProtectedRoute>
                              <OrderReturnPage />
                            </ProtectedRoute>
                          } />
                          <Route path="/order/:orderId" element={
                            <ProtectedRoute>
                              <OrderStatus />
                            </ProtectedRoute>
                          } />
                          <Route path="/order" element={
                            <ProtectedRoute>
                              <OrderListPage />
                            </ProtectedRoute>
                          } />
                          <Route path="/profile" element={
                            <ProtectedRoute>
                              <Profile />
                            </ProtectedRoute>
                          } />
                          <Route path="/vendor/login" element={<VendorLogin />} />
                          <Route path="/vendor/dashboard" element={<VendorDashboard />} />
                          <Route path="/email-verify" element={<EmailVerify />} />
                          <Route path="/reset-password" element={<ResetPassword />} />
                          <Route path="/terms" element={<TermsOfService />} />
                          <Route path="/privacy" element={<Privacy />} />
                          <Route path="/about" element={<About />} />
                        </Routes>
                      </main>
                      <Footer />
                      <Toaster position="top-right" />
                      <PartRequestPopup />
                    </div>
                  </Router>
                </Elements>
              </WishlistProvider>
            </CurrencyProvider>
          </LanguageProvider>
        </ThemeProvider>
        </SearchProvider>
      </ProductProvider>
    </QueryClientProvider>
  );
}