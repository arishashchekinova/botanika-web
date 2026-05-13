//app/LayouContext.jsx
'use client';

import Navbar from '@/components/Navbar';
import CartDrawer from '@/components/CartDrawer';
import { useCart } from '@/context/CartContext';

export default function LayoutContent({ children }) {
  const { cart, removeFromCart, updateQuantity, isDrawerOpen, setIsDrawerOpen } = useCart();

  return (
    <>
      <Navbar />
      {children}
      <CartDrawer
        cart={cart}
        onRemove={removeFromCart}
        onQuantityChange={updateQuantity}
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />
    </>
  );
}
