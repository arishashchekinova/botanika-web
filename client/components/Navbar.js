'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function Navbar({ cartCount = 0 }) {
  const [search, setSearch] = useState('')

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <div className="logo">
          <span className="logo-icon">▲</span> ACME STORE
        </div>
        <div className="nav-links">
          <a href="#">All</a>
          <a href="#">Shirts</a>
          <a href="#">Stickers</a>
        </div>
      </div>

      <div className="navbar-center">
        <input
          type="text"
          className="search-input"
          placeholder="Search for products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="navbar-right">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="cart-button"
        >
          🛒
          {cartCount > 0 && (
            <span className="cart-count">{cartCount}</span>
          )}
        </motion.button>
      </div>
    </nav>
  )
}
