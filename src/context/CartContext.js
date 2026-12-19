'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import { getCartLineSubtotal } from '@/lib/bundlePricing';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  // Load from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('xerodirt_cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse cart');
      }
    }
  }, []);

  // Save to localStorage when cart changes
  useEffect(() => {
    localStorage.setItem('xerodirt_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (service, tier) => {
    setCartItems(prev => {
      const existingItemIndex = prev.findIndex(item =>
        item.tier.name === tier.name && item.service.id === service.id
      );

      if (existingItemIndex >= 0) {
        const newCart = [...prev];
        const existing = newCart[existingItemIndex];
        const maxQty = existing.tier?.maxQuantity || tier?.maxQuantity;
        if (maxQty && existing.quantity >= maxQty) {
          return prev;
        }
        newCart[existingItemIndex] = {
          ...existing,
          quantity: existing.quantity + 1,
        };
        return newCart;
      }

      return [...prev, { service, tier, quantity: 1, id: `${service.id}-${tier.name}` }];
    });
  };

  // ✅ New: Direct update for + and - buttons
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(prev =>
      prev.map(item => {
        if (item.id !== id) return item;
        const maxQty = item.tier?.maxQuantity;
        const clamped = maxQty ? Math.min(newQuantity, maxQty) : newQuantity;
        return { ...item, quantity: clamped };
      })
    );
  };

  // ✅ Fixed: Standard removal function
  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  // Automatically recalculate totals (supports bundle quantity pricing + per-unit add-ons)
  const cartTotal = cartItems.reduce(
    (total, item) => total + getCartLineSubtotal(item.tier, item.quantity),
    0
  );
  const cartItemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      updateQuantity, // Added to export
      removeFromCart,
      clearCart,
      cartTotal,
      cartItemCount
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}