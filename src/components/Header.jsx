import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import '../styles/header.css'

const NAV_ITEMS = [
  { label: 'Birthday', slug: 'birthday' },
  { label: 'Occasions', slug: 'occasions' },
  { label: 'Anniversary', slug: 'anniversary' },
  { label: 'Flowers', slug: 'flowers' },
  { label: 'Cakes', slug: 'cakes' },
  { label: 'Personalised', slug: 'personalised' }
]

export default function Header() {
  return (
    <motion.header
      className="site-header"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 80, damping: 12 }}
    >
      <div className="header-left">
        <div className="logo">fnp</div>
        <div className="location">📍 Location missing</div>
      </div>

      <div className="header-center">
        <input className="search-bar" placeholder="Sending good luck plants or more" />
      </div>

      <nav className="main-nav">
        {NAV_ITEMS.map((i) => (
          <Link key={i.slug} to={`/category/${i.slug}`} className="nav-link">
            {i.label}
          </Link>
        ))}
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/products" className="nav-link">Products</Link>
      </nav>
    </motion.header>
  )
}
