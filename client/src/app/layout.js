//app/layout.js
'use client';

import './globals.css';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import LayoutContent from './LayoutContent'; // ✅ импорт

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <head>
          <title>Ботаника</title>
      </head>
      <body className="flex flex-col min-h-screen bg-gray-50">
        <AuthProvider>
          <CartProvider>
            <Toaster />
            <LayoutContent>{children}</LayoutContent> {/* ✅ ВОТ ЭТО */}
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
