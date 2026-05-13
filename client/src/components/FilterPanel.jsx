// src/components/FilterPanel.jsx
'use client';

import { useState, useEffect } from 'react';
import { Search, Tag, ChevronsUpDown } from 'lucide-react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.1, when: 'beforeChildren' } }
};

const fieldVariants = {
  hidden: { opacity: 0, y: -10 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 20 } }
};

export default function FilterPanel({ onSearch, onSort, onFilterCategory }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortOption, setSortOption] = useState('');
  const [categories, setCategories] = useState([]);

  // Загружаем категории при монтировании
  useEffect(() => {
    async function fetchCats() {
      try {
        const res = await fetch('/api/categories');
        if (!res.ok) throw new Error('Ошибка загрузки категорий');
        const data = await res.json();
        setCategories(data);
      } catch (err) {
        console.error(err);
      }
    }
    fetchCats();
  }, []);

  // Вызываем коллбеки при изменениях
  useEffect(() => onSearch(searchTerm), [searchTerm, onSearch]);
  useEffect(() => onFilterCategory(selectedCategory), [selectedCategory, onFilterCategory]);
  useEffect(() => onSort(sortOption), [sortOption, onSort]);

  return (
    <motion.div
      className="p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-lg flex flex-wrap gap-4 items-center justify-between"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Поиск */}
      <motion.div
        className="flex items-center bg-gray-50 dark:bg-gray-700 rounded-lg px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-blue-500"
        variants={fieldVariants}
      >
        <Search className="text-gray-500 dark:text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Поиск по названию..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="ml-2 bg-transparent focus:outline-none text-gray-700 dark:text-gray-200 w-full"
        />
      </motion.div>

      {/* Фильтр по категории */}
      <motion.div
        className="flex items-center bg-gray-50 dark:bg-gray-700 rounded-lg px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-blue-500"
        variants={fieldVariants}
      >
        <Tag className="text-gray-500 dark:text-gray-400" size={20} />
        <select
          value={selectedCategory}
          onChange={e => setSelectedCategory(e.target.value)}
          className="ml-2 bg-transparent focus:outline-none text-gray-700 dark:text-gray-200 w-full"
        >
          <option value="">Все категории</option>
          {categories.map(cat => (
            <option key={cat._id} value={cat.categoryId}>
              {cat.category}
            </option>
          ))}
        </select>
      </motion.div>

      {/* Сортировка */}
      <motion.div
        className="flex items-center bg-gray-50 dark:bg-gray-700 rounded-lg px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-blue-500"
        variants={fieldVariants}
      >
        <ChevronsUpDown className="text-gray-500 dark:text-gray-400" size={20} />
        <select
          value={sortOption}
          onChange={e => setSortOption(e.target.value)}
          className="ml-2 bg-transparent focus:outline-none text-gray-700 dark:text-gray-200 w-full"
        >
          <option value="">Сортировка</option>
          <option value="priceAsc">Цена: по возрастанию</option>
          <option value="priceDesc">Цена: по убыванию</option>
          <option value="nameAsc">Название: A–Z</option>
          <option value="nameDesc">Название: Z–A</option>
        </select>
      </motion.div>
    </motion.div>
  );
}
