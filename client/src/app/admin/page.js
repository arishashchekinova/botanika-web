'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const API_URL = typeof window !== 'undefined'
  ? `http://${window.location.hostname}:5000`
  : 'http://localhost:5000';

const statusList = ['pending', 'confirmed', 'completed', 'cancelled'];
const statusLabels = {
  pending: 'Новый',
  confirmed: 'Подтверждён',
  completed: 'Выполнен',
  cancelled: 'Отменён'
};
const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  confirmed: 'bg-blue-100 text-blue-800',
  completed: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800'
};

export default function AdminPage() {
  const [orders, setOrders] = useState([]);
  const [items, setItems] = useState({});
  const [products, setProducts] = useState({});
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);
  const [tab, setTab] = useState('active');

  const fetchOrders = async () => {
    try {
      const res = await fetch(`${API_URL}/api/orders`);
      const data = await res.json();
      if (Array.isArray(data)) setOrders(data.reverse());
    } finally {
      setLoading(false);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API_URL}/api/products/full`);
      const data = await res.json();
      if (Array.isArray(data)) {
        const map = {};
        data.forEach(p => { map[p.productId] = { name: p.name, price: parseFloat(p.price?.$numberDecimal || p.price) || 0 }; });
        setProducts(map);
      }
    } catch (e) { console.error(e); }
  };

  useEffect(() => { fetchOrders(); fetchProducts(); }, []);

  const loadItems = async (orderId) => {
    if (items[orderId]) return;
    try {
      const res = await fetch(`${API_URL}/api/order-items`);
      const data = await res.json();
      const filtered = data.filter(i => i.orderId === orderId);
      setItems(prev => ({ ...prev, [orderId]: filtered }));
    } catch (e) { console.error(e); }
  };

  const changeStatus = async (orderId, newStatus) => {
    try {
      await fetch(`${API_URL}/api/orders/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      fetchOrders();
      setExpanded(null);
    } catch (e) { console.error(e); }
  };

  const deleteOrder = async (orderId) => {
    if (!confirm(`Удалить заказ #${orderId} навсегда?`)) return;
    try {
      await fetch(`${API_URL}/api/orders/${orderId}`, { method: 'DELETE' });
      // Удаляем связанные позиции
      const allItems = await fetch(`${API_URL}/api/order-items`).then(r => r.json());
      const related = allItems.filter(i => i.orderId === orderId);
      for (const item of related) {
        await fetch(`${API_URL}/api/order-items/${item.orderItemId}`, { method: 'DELETE' });
      }
      fetchOrders();
      setExpanded(null);
    } catch (e) { console.error(e); }
  };

  const activeOrders = orders.filter(o => o.status === 'pending' || o.status === 'confirmed');
  const archivedOrders = orders.filter(o => o.status === 'completed' || o.status === 'cancelled');

  const renderOrder = (order) => {
    const orderItems = items[order.orderId] || [];
    const total = orderItems.reduce((sum, item) => {
      const price = products[item.productId]?.price || 0;
      return sum + price * item.quantity;
    }, 0);

    return (
      <motion.div key={order.orderId} className="bg-white rounded-xl shadow p-4 border" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
          <div className="cursor-pointer flex-1" onClick={() => { loadItems(order.orderId); setExpanded(expanded === order.orderId ? null : order.orderId); }}>
            <span className="font-semibold text-lg">Заказ #{order.orderId}</span>
            <p className="text-sm text-gray-500">
              {order.customerName || '—'} · {order.customerPhone || '—'}
            </p>
            <p className="text-xs text-gray-400">
              {new Date(order.order_date).toLocaleString('ru-RU')} · {order.address || 'Самовывоз'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[order.status] || 'bg-gray-100'}`}>
              {statusLabels[order.status]}
            </span>
            <span className="text-gray-400 cursor-pointer text-xl" onClick={() => { loadItems(order.orderId); setExpanded(expanded === order.orderId ? null : order.orderId); }}>
              {expanded === order.orderId ? '▲' : '▼'}
            </span>
          </div>
        </div>

        <AnimatePresence>
          {expanded === order.orderId && (
            <motion.div className="mt-4 pt-4 border-t space-y-3" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <p><strong>📞 Телефон:</strong> {order.customerPhone || '—'}</p>
                <p><strong>📧 Email:</strong> {order.customerEmail || '—'}</p>
                <p><strong>📍 Способ получения:</strong> {order.address || '—'}</p>
                {order.comment && <p className="col-span-2"><strong>💬 Комментарий:</strong> {order.comment}</p>}
              </div>

              <div>
                <p className="text-sm font-medium mb-2">🍽️ Блюда:</p>
                {orderItems.length > 0 ? (
                  <div className="space-y-1">
                    {orderItems.map((item, i) => (
                      <div key={i} className="flex justify-between bg-gray-50 px-3 py-2 rounded text-sm">
                        <span>{products[item.productId]?.name || `Блюдо #${item.productId}`}</span>
                        <span className="text-gray-500">
                          {products[item.productId]?.price || 0} ₽ × {item.quantity} = {(products[item.productId]?.price || 0) * item.quantity} ₽
                        </span>
                      </div>
                    ))}
                    <div className="flex justify-between font-bold text-sm pt-2 border-t">
                      <span>Итого:</span>
                      <span className="text-green-600">{total} ₽</span>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-gray-400 italic">Загрузка...</p>
                )}
              </div>

              {tab === 'active' && (
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="text-sm font-medium text-gray-500">Статус:</span>
                  {statusList.map(s => (
                    <button key={s} onClick={() => changeStatus(order.orderId, s)} className={`px-3 py-1 rounded-full text-xs font-medium transition ${order.status === s ? statusColors[s] + ' ring-2 ring-offset-1' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                      {statusLabels[s]}
                    </button>
                  ))}
                </div>
              )}

              {tab === 'archive' && (
                <div className="flex justify-end pt-2">
                  <button
                    onClick={() => deleteOrder(order.orderId)}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700 hover:bg-red-200 transition"
                  >
                    🗑 Удалить
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-green-700 mb-2">📋 Заказы</h1>

      <div className="flex gap-4 mb-6 border-b">
        <button onClick={() => { setTab('active'); setExpanded(null); }} className={`pb-2 px-1 font-medium transition border-b-2 ${tab === 'active' ? 'border-green-600 text-green-700' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
          🟢 Активные ({activeOrders.length})
        </button>
        <button onClick={() => { setTab('archive'); setExpanded(null); }} className={`pb-2 px-1 font-medium transition border-b-2 ${tab === 'archive' ? 'border-gray-600 text-gray-700' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
          📦 Архив ({archivedOrders.length})
        </button>
      </div>

      {loading ? (
        <p className="text-gray-500">Загрузка...</p>
      ) : (
        <div className="space-y-3">
          {tab === 'active' && activeOrders.length === 0 && <p className="text-gray-500 text-center py-10">Нет активных заказов 🎉</p>}
          {tab === 'archive' && archivedOrders.length === 0 && <p className="text-gray-500 text-center py-10">Архив пуст</p>}
          {tab === 'active' && activeOrders.map(renderOrder)}
          {tab === 'archive' && archivedOrders.map(renderOrder)}
        </div>
      )}

      <div className="mt-8 text-center">
        <a href="/" className="text-green-600 hover:underline">← На главную</a>
      </div>
    </div>
  );
}