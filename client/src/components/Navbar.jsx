'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, Phone, Menu, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

const headerVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 25 } }
};
const buttonVariants = { hover: { scale: 1.1 }, tap: { scale: 0.9 } };
const menuVariants = {
  hidden: { x: '100%' },
  visible: { x: 0, transition: { type: 'spring', stiffness: 300, damping: 30 } }
};

export default function Navbar() {
  const { cart, toggleCartDrawer } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const linkClasses = href =>
    `transition-colors text-lg font-medium ${
      typeof window !== 'undefined' && window.location.pathname === href
        ? 'text-green-700'
        : 'text-gray-700 dark:text-gray-200 hover:text-green-700'
    }`;

  return (
    <motion.header
      className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50 px-6 py-4"
      variants={headerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <motion.div whileHover="hover" whileTap="tap" variants={buttonVariants}>
          <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-green-700">
            БОТАНИКА
          </Link>
        </motion.div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-lg font-medium text-green-700">Главная</Link>
          <Link href="/partners" className="text-lg font-medium text-gray-700 dark:text-gray-200 hover:text-green-700 transition-colors">Мероприятия</Link>
          <Link href="/about" className="text-lg font-medium text-gray-700 dark:text-gray-200 hover:text-green-700 transition-colors">О ресторане</Link>
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-6">
          <a
            href="tel:+79340484484"
            className="flex items-center gap-2 text-green-700 font-medium hover:text-green-800 transition-colors"
          >
            <Phone size={18} />
            <span className="text-sm">+7 934 048-44-84</span>
          </a>

          <motion.button
            onClick={toggleCartDrawer}
            className="relative text-gray-700 dark:text-gray-200 hover:text-green-700 transition-colors"
            whileHover="hover" whileTap="tap" variants={buttonVariants}
          >
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-green-500 text-white text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </motion.button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-gray-700 dark:text-gray-200"
          onClick={() => setMenuOpen(true)}
        >
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="fixed top-0 right-0 w-full h-full bg-white dark:bg-gray-900 p-6 flex flex-col gap-8 z-50"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={menuVariants}
          >
            <button className="self-end" onClick={() => setMenuOpen(false)}>
              <X size={28} className="text-gray-700 dark:text-gray-200" />
            </button>
            <Link href="/" className="text-lg font-medium text-green-700" onClick={() => setMenuOpen(false)}>Главная</Link>
            <Link href="/partners" className="text-lg font-medium text-gray-700 dark:text-gray-200 hover:text-green-700" onClick={() => setMenuOpen(false)}>Мероприятия</Link>
            <Link href="/about" className="text-lg font-medium text-gray-700 dark:text-gray-200 hover:text-green-700" onClick={() => setMenuOpen(false)}>О ресторане</Link>

            <div className="flex items-center gap-6 mt-auto">
              <a href="tel:+79340484484" className="flex items-center gap-2 text-green-700 font-medium">
                <Phone size={20} />
                <span>+7 934 048-44-84</span>
              </a>

              <motion.button
                onClick={toggleCartDrawer}
                className="relative text-gray-700 dark:text-gray-200 hover:text-green-700 transition-colors"
                whileHover="hover" whileTap="tap" variants={buttonVariants}
              >
                <ShoppingCart size={24} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-3 bg-green-500 text-white text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </motion.button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}