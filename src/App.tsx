import React, { useState } from 'react';
import { Header } from './components/header';
import { HeroSection } from './components/hero-section';
import { CategoriesSection } from './components/categories-section';
import { FeaturedProducts } from './components/featured-products';
import { FeaturedScripts } from './components/featured-scripts';
import { ShoppingCart } from './components/shopping-cart';
import { CheckoutModal } from './components/checkout-modal';
import { SignInModal } from './components/sign-in-modal';
import { Dashboard } from './components/dashboard';
import { Footer } from './components/footer';
import { AuthProvider } from './components/auth-context';
import { CartProvider } from './components/cart-context';
import { useCart } from './components/cart-context';
import { useAuth } from './components/auth-context';
import { toast } from 'sonner@2.0.3';
import { Toaster } from './components/ui/sonner';

function AppContent() {
  const { cartItems, cartItemCount, updateQuantity, removeFromCart } = useCart();
  const { isAuthenticated, loading } = useAuth();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSignInModalOpen, setIsSignInModalOpen] = useState(false);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const handleCheckout = () => {
    if (!isAuthenticated) {
      setIsSignInModalOpen(true);
      return;
    }
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderComplete = () => {
    setIsCheckoutOpen(false);
    toast.success("Thank you for your purchase! 🎮");
  };

  const handleSignInRequired = () => {
    setIsSignInModalOpen(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header 
        cartItemCount={cartItemCount}
        onCartClick={() => setIsCartOpen(true)}
        onDashboardClick={() => setIsDashboardOpen(true)}
        activeSection={activeSection}
        onNavigate={setActiveSection}
      />
      
      <main>
        <HeroSection onNavigate={setActiveSection} />
        <FeaturedScripts />
        <CategoriesSection onNavigate={setActiveSection} />
        <div id="featured-products">
          <FeaturedProducts />
        </div>
      </main>
      
      <Footer />
      
      <ShoppingCart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onCheckout={handleCheckout}
        onSignInRequired={handleSignInRequired}
      />
      
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onOrderComplete={handleOrderComplete}
        onSignInRequired={handleSignInRequired}
      />
      
      <Dashboard
        isOpen={isDashboardOpen}
        onClose={() => setIsDashboardOpen(false)}
      />
      
      <SignInModal 
        isOpen={isSignInModalOpen} 
        onClose={() => setIsSignInModalOpen(false)} 
      />
      
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
}