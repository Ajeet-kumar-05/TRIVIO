import React, { useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import { Toaster } from "./components/ui/toaster";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Orders from "./pages/Orders";
import Admin from "./pages/Admin";
import CreatorDashboard from "./pages/CreatorDashboard";

function App() {
  useEffect(() => {
    // Aggressive watermark removal
    const removeWatermarks = () => {
      // Remove by ID
      const badge = document.getElementById('emergent-badge');
      if (badge) badge.remove();
      
      // Remove by text content
      document.querySelectorAll('a, button, div').forEach(el => {
        if (el.textContent && el.textContent.includes('Made with Emergent')) {
          el.remove();
        }
      });
      
      // Remove fixed elements in bottom-right corner
      document.querySelectorAll('[style*="position: fixed"]').forEach(el => {
        const style = window.getComputedStyle(el);
        if (style.position === 'fixed') {
          const rect = el.getBoundingClientRect();
          if (rect.bottom > window.innerHeight - 100 && 
              rect.right > window.innerWidth - 200) {
            el.remove();
          }
        }
      });
    };
    
    // Run immediately
    removeWatermarks();
    
    // Run on interval
    const interval = setInterval(removeWatermarks, 500);
    
    // Cleanup
    return () => clearInterval(interval);
  }, []);

  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <div className="App flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="/creator/dashboard" element={<CreatorDashboard />} />
              </Routes>
            </main>
            <Footer />
          </div>
          <Toaster />
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
