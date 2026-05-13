'use client'

import { motion } from 'framer-motion'

export default function ProductCard({ product, onAddToCart }) {
  return (
    <motion.div
      className="product-card"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
    >
      <h2 style={{ fontSize: '1.25rem', marginBottom: '10px' }}>{product.name}</h2>
      <p style={{ fontSize: '1rem', marginBottom: '10px' }}>${product.price}</p>
      <button onClick={onAddToCart} className="button">Добавить в корзину</button>
    </motion.div>
  )
}
