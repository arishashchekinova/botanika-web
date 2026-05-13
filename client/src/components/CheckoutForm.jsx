'use client';

import { X, User, Mail, MapPin, Phone, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';

const API_URL = typeof window !== 'undefined'
  ? `http://${window.location.hostname}:5000`
  : 'http://localhost:5000';

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 }
};

const modalVariants = {
  hidden: { scale: 0.9, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 25 } }
};

const fieldVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: i => ({ opacity: 1, y: 0, transition: { delay: i * 0.1 } })
};

export function CheckoutForm({ onClose, onSubmit }) {
  const { cart, clearCart } = useCart();
  const router = useRouter();
  const [values, setValues] = useState({
    name: '', phone: '', email: '', address: 'Самовывоз', comment: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const handleKey = e => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const validate = () => {
    const errs = {};
    if (!values.name.trim()) errs.name = 'Введите имя';
    const phoneClean = values.phone.replace(/[\s()\-+]/g, '');
    if (!phoneClean || phoneClean.length < 10) errs.phone = 'Введите корректный номер';
    if (values.email.trim() && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email)) {
      errs.email = 'Неверный формат почты';
    }
    return errs;
  };

  const handleChange = key => e => {
    setValues(v => ({ ...v, [key]: e.target.value }));
    setErrors(errs => ({ ...errs, [key]: '' }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    try {
      const res = await fetch(`${API_URL}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: values.name,
          customerPhone: values.phone,
          customerEmail: values.email,
          address: values.address,
          comment: values.comment,
          status: 'pending'
        })
      });

      if (!res.ok) throw new Error('Ошибка создания заказа');

      const createdOrder = await res.json();
      const orderId = createdOrder.orderId;

      for (const item of cart) {
        await fetch(`${API_URL}/api/order-items`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            orderItemId: Math.floor(Math.random() * 1000000),
            orderId,
            productId: item.productId,
            quantity: item.quantity
          })
        });
      }

      toast.success(`Заказ #${orderId} принят! Ожидайте звонка для подтверждения.`);
      clearCart();
      onSubmit(values);
      onClose();
      router.push('/');
    } catch (err) {
      toast.error('Ошибка оформления. Попробуйте позже.');
    }
  };

  const total = cart.reduce((sum, item) => sum + (parseFloat(item.price?.$numberDecimal ?? item.price) || 0) * item.quantity, 0);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
        variants={backdropVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
      >
        <motion.div
          className="relative w-full max-w-lg bg-white rounded-2xl shadow-xl p-6 mx-4 max-h-[90vh] overflow-y-auto"
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
        >
          <motion.button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          >
            <X size={24} />
          </motion.button>

          <motion.h2
            className="text-2xl font-bold mb-2 text-center text-gray-800"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Оформление заказа
          </motion.h2>

          <p className="text-center text-gray-500 text-sm mb-4">
            {cart.length} {cart.length === 1 ? 'блюдо' : cart.length < 5 ? 'блюда' : 'блюд'} на {total.toFixed(0)} ₽
          </p>

          <div className="mb-4 p-3 bg-green-50 rounded-lg text-sm text-green-700 text-center">
            🛵 Доставка по Ставрополю от 30 минут
          </div>

          <form className="space-y-3" onSubmit={handleSubmit} noValidate>
            <motion.div custom={0} variants={fieldVariants} initial="hidden" animate="visible">
              <div className={`flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-3 shadow-sm border ${errors.name ? 'border-red-300' : 'border-transparent'}`}>
                <User size={18} className="text-gray-400" />
                <input
                  type="text"
                  value={values.name}
                  onChange={handleChange('name')}
                  placeholder="Ваше имя *"
                  className="w-full bg-transparent focus:outline-none text-gray-700 placeholder-gray-400"
                />
              </div>
              {errors.name && <p className="text-red-500 text-xs mt-1 ml-1">{errors.name}</p>}
            </motion.div>

            <motion.div custom={1} variants={fieldVariants} initial="hidden" animate="visible">
              <div className={`flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-3 shadow-sm border ${errors.phone ? 'border-red-300' : 'border-transparent'}`}>
                <Phone size={18} className="text-gray-400" />
                <input
                  type="tel"
                  value={values.phone}
                  onChange={handleChange('phone')}
                  placeholder="+7 999 000-00-00 *"
                  className="w-full bg-transparent focus:outline-none text-gray-700 placeholder-gray-400"
                />
              </div>
              {errors.phone && <p className="text-red-500 text-xs mt-1 ml-1">{errors.phone}</p>}
            </motion.div>

            <motion.div custom={2} variants={fieldVariants} initial="hidden" animate="visible">
              <div className={`flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-3 shadow-sm border ${errors.email ? 'border-red-300' : 'border-transparent'}`}>
                <Mail size={18} className="text-gray-400" />
                <input
                  type="email"
                  value={values.email}
                  onChange={handleChange('email')}
                  placeholder="Email (необязательно)"
                  className="w-full bg-transparent focus:outline-none text-gray-700 placeholder-gray-400"
                />
              </div>
              {errors.email && <p className="text-red-500 text-xs mt-1 ml-1">{errors.email}</p>}
            </motion.div>

            <motion.div custom={3} variants={fieldVariants} initial="hidden" animate="visible">
              <div className="flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-3 shadow-sm">
                <MapPin size={18} className="text-gray-400" />
                <select
                  value={values.address}
                  onChange={handleChange('address')}
                  className="w-full bg-transparent focus:outline-none text-gray-700"
                >
                  <option value="Самовывоз">🏠 Самовывоз из рестобара</option>
                  <option value="Доставка">🛵 Доставка (указать адрес ниже)</option>
                </select>
              </div>
            </motion.div>

            <motion.div custom={4} variants={fieldVariants} initial="hidden" animate="visible">
              <div className="flex items-start gap-3 bg-gray-50 rounded-lg px-4 py-3 shadow-sm">
                <MessageSquare size={18} className="text-gray-400 mt-2" />
                <textarea
                  value={values.comment}
                  onChange={handleChange('comment')}
                  placeholder="Комментарий к заказу (аллергии, пожелания, адрес для доставки)"
                  rows={2}
                  className="w-full bg-transparent focus:outline-none text-gray-700 placeholder-gray-400 resize-none"
                />
              </div>
            </motion.div>

            <motion.button
              type="submit"
              className="w-full py-3 rounded-lg bg-gradient-to-r from-green-600 to-emerald-500 text-white font-semibold shadow-md hover:shadow-lg focus:outline-none mt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Подтвердить заказ
            </motion.button>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}