'use client';

import { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const toggleCartDrawer = () => setIsDrawerOpen(prev => !prev);

  const addToCart = (product) => {
    if (!product || !product.productId || !product.name || !product.price) return;

    setCart(prev => {
      const existing = prev.find(p => p.productId === product.productId);
      if (existing) {
        return prev.map(p =>
          p.productId === product.productId
            ? { ...p, quantity: p.quantity + 1 }
            : p
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (product) => {
    setCart(prev => prev.filter(p => p.productId !== product.productId));
  };

  const updateQuantity = (product, quantity) => {
    setCart(prev =>
      prev.map(p =>
        p.productId === product.productId
          ? { ...p, quantity: Math.max(1, quantity) }
          : p
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isDrawerOpen,
        setIsDrawerOpen,
        toggleCartDrawer,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
