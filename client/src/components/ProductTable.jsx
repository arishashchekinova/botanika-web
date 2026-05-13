'use client';

import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { DollarSign, ChevronDown, ArrowUpDown, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { levenshteinDistance } from '@/utils/levenshteinDistance';
import { useCart } from '@/context/CartContext';

const API_URL = typeof window !== 'undefined'
  ? `http://${window.location.hostname}:5000`
  : 'http://localhost:5000';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 200, damping: 20 } }
};

export default function ProductTable() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState(''); // '' | 'price-asc' | 'price-desc'
  const [isLoading, setIsLoading] = useState(true);
  const [suggestion, setSuggestion] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${API_URL}/api/products/full`);
        const data = await res.json();
        if (Array.isArray(data)) {
          setProducts(data);
          setFiltered(data);
        }
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  useEffect(() => {
    let list = [...products];
    setSuggestion(null);

    if (search) {
      list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
      if (!list.length && products.length) {
        let best = '';
        let minDist = Infinity;
        for (const p of products) {
          const d = levenshteinDistance(search.toLowerCase(), p.name.toLowerCase());
          if (d < minDist) { minDist = d; best = p.name; }
        }
        setSuggestion(best);
      }
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => parseFloat(a.price?.$numberDecimal || a.price) - parseFloat(b.price?.$numberDecimal || b.price));
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => parseFloat(b.price?.$numberDecimal || b.price) - parseFloat(a.price?.$numberDecimal || a.price));
    }

    setFiltered(list);
  }, [search, sortBy, products]);

  const togglePriceSort = () => {
    if (sortBy === 'price-asc') setSortBy('price-desc');
    else if (sortBy === 'price-desc') setSortBy('');
    else setSortBy('price-asc');
  };

  const resetFilters = () => {
    setSortBy('');
    setSearch('');
  };

  return (
    <div className="p-6 space-y-6">
      {/* Search & Sort Controls */}
      <motion.div className="flex flex-col sm:flex-row items-center justify-between gap-4"
        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 200 }}
      >
        <div className="relative w-full sm:w-64">
          <Input
            placeholder="Поиск по названию..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pr-8"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <X size={16} />
            </button>
          )}
        </div>
        <div className="flex space-x-2">
          <motion.button
            onClick={togglePriceSort}
            className={`flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium transition border ${
              sortBy === 'price-asc'
                ? 'bg-green-50 border-green-300 text-green-700'
                : sortBy === 'price-desc'
                ? 'bg-green-50 border-green-300 text-green-700'
                : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            {sortBy === 'price-asc' && <ArrowUpDown size={16} className="text-green-600" />}
            {sortBy === 'price-desc' && <ArrowUpDown size={16} className="text-green-600" />}
            {!sortBy && <DollarSign size={16} className="text-gray-400" />}
            <span>
              {sortBy === 'price-asc' && 'По возрастанию'}
              {sortBy === 'price-desc' && 'По убыванию'}
              {!sortBy && 'По цене'}
            </span>
            <ChevronDown size={14} className={`transition ${sortBy === 'price-desc' ? 'rotate-180' : ''}`} />
          </motion.button>

          {(sortBy || search) && (
            <motion.button
              onClick={resetFilters}
              className="flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium bg-gray-100 text-gray-500 hover:bg-gray-200 transition border border-gray-200"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <X size={14} />
              Сброс
            </motion.button>
          )}
        </div>
      </motion.div>

      {suggestion && (
        <AnimatePresence>
          <motion.div className="text-sm text-gray-500"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          >
            Возможно, вы имели в виду:&nbsp;
            <button onClick={() => setSearch(suggestion)} className="text-green-600 hover:underline">
              {suggestion}
            </button>
          </motion.div>
        </AnimatePresence>
      )}

      {/* Product Grid */}
      <motion.div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
        variants={containerVariants} initial="hidden" animate="visible"
      >
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-60 bg-gray-200 rounded-2xl animate-pulse" />
            ))
          : filtered.map(product => (
              <motion.div key={product.productId} variants={itemVariants} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Card className="rounded-2xl shadow-md">
                  <CardContent className="p-4 space-y-3">
                    <h3 className="text-lg font-semibold">{product.name}</h3>
                    <p className="text-sm text-gray-600 line-clamp-2">{product.description}</p>
                    <p className="text-xl font-bold text-green-600">
                      {parseFloat(product.price?.$numberDecimal || product.price).toFixed(0)} ₽
                    </p>
                    <Button
                      onClick={() => {
                        addToCart(product);
                        toast.success(<span><strong>{product.name}</strong> добавлен в корзину</span>);
                      }}
                      className="mt-4 px-4 py-1 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-full text-sm"
                    >
                      В корзину
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
      </motion.div>
    </div>
  );
}
