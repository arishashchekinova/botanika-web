'use client';

import { X, Plus, Minus, Trash2, ShoppingCart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { useState } from 'react';
import { CheckoutForm } from './CheckoutForm';

const backdropVariants = {
  hidden: { opacity: 0, transition: { duration: 0.2 } },
  visible: { opacity: 1, transition: { duration: 0.3 } }
};

const drawerVariants = {
  hidden: { x: '100%', transition: { type: 'spring', stiffness: 300, damping: 30 } },
  visible: { x: 0, transition: { type: 'spring', stiffness: 300, damping: 30 } }
};

const itemVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: i => ({ opacity: 1, x: 0, transition: { delay: i * 0.05, type: 'spring', stiffness: 200, damping: 20 } })
};

export default function CartDrawer() {
  const { cart, removeFromCart, updateQuantity, isDrawerOpen, setIsDrawerOpen } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);
  const total = cart.reduce((sum, item) => sum + (parseFloat(item.price?.$numberDecimal ?? item.price) || 0) * item.quantity, 0);

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
        >
          <motion.div
            className="absolute inset-0 bg-black/20 backdrop-blur-sm"
            onClick={() => setIsDrawerOpen(false)}
          />

          <motion.aside
            className="relative ml-auto w-full max-w-sm h-full bg-white dark:bg-gray-900 rounded-l-2xl shadow-2xl flex flex-col"
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            {/* Заголовок */}
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="text-2xl font-semibold flex items-center gap-2 text-gray-800 dark:text-gray-100">
                <ShoppingCart size={24} /> Ваш заказ
              </h2>
              <motion.button
                onClick={() => setIsDrawerOpen(false)}
                className="p-2 text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <X size={24} />
              </motion.button>
            </div>

            {/* Список блюд */}
            <div className="flex-1 overflow-y-auto p-4">
              {cart.length === 0 ? (
                <div className="text-center mt-10">
                  <p className="text-gray-400 dark:text-gray-500 text-6xl mb-4">🛒</p>
                  <p className="text-gray-500 dark:text-gray-400">Корзина пуста</p>
                  <p className="text-sm text-gray-400 mt-2">Добавьте блюда из меню</p>
                </div>
              ) : (
                <ul className="space-y-2">
                  {cart.map((item, idx) => (
                    <motion.li
                      key={item.productId}
                      custom={idx}
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                      exit={{ opacity: 0, x: 20, transition: { duration: 0.2 } }}
                      className="flex justify-between items-center gap-3 bg-gray-50 dark:bg-gray-800 rounded-lg p-3 shadow-sm"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-800 dark:text-gray-100 truncate">{item.name}</p>
                        <p className="text-sm text-green-600 dark:text-green-400">
                          {(parseFloat(item.price?.$numberDecimal ?? item.price) || 0).toFixed(0)} ₽ × {item.quantity}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <motion.button
                          onClick={() => updateQuantity(item, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="p-1 rounded disabled:opacity-50 hover:bg-gray-200 dark:hover:bg-gray-700"
                          whileHover={item.quantity > 1 ? { scale: 1.1 } : {}}
                        >
                          <Minus size={16} />
                        </motion.button>
                        <span className="px-2 text-gray-800 dark:text-gray-100 min-w-[20px] text-center">{item.quantity}</span>
                        <motion.button
                          onClick={() => updateQuantity(item, item.quantity + 1)}
                          className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
                          whileHover={{ scale: 1.1 }}
                        >
                          <Plus size={16} />
                        </motion.button>
                      </div>
                      <motion.button
                        onClick={() => removeFromCart(item)}
                        className="p-1 text-red-500 hover:text-red-700 dark:hover:text-red-400"
                        whileHover={{ scale: 1.1 }}
                      >
                        <Trash2 size={16} />
                      </motion.button>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            {/* Итого и кнопка */}
            <div className="p-4 border-t">
              <div className="flex justify-between items-center text-lg font-semibold mb-4 text-gray-800 dark:text-gray-100">
                <span>Итого:</span>
                <span className="text-green-600 dark:text-green-400">{total.toFixed(0)} ₽</span>
              </div>
              <motion.button
                onClick={() => setShowCheckout(true)}
                disabled={cart.length === 0}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-green-600 to-emerald-500 text-white font-medium shadow-md hover:shadow-lg focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={cart.length > 0 ? { scale: 1.02 } : {}}
                whileTap={cart.length > 0 ? { scale: 0.98 } : {}}
              >
                Оформить заказ
              </motion.button>
            </div>

            {showCheckout && (
              <CheckoutForm onClose={() => setShowCheckout(false)} onSubmit={() => setIsDrawerOpen(false)} />
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}