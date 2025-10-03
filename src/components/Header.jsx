import React, { useState, useEffect } from 'react'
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
  const [open, setOpen] = useState(false)

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    // prevent body scroll when menu open on small screens
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  function closeMenu() {
    setOpen(false)
  }

  return (
    <motion.header
      className={`site-header ${open ? 'open' : ''}`}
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

      <button
        className="hamburger"
        onClick={() => setOpen((v) => !v)}
        aria-label="menu"
        aria-expanded={open}
        aria-controls="main-navigation"
      >
        ☰
      </button>

      {/* overlay shown on small screens when menu open */}
      <div className={`nav-overlay ${open ? 'visible' : ''}`} onClick={closeMenu} />

      <nav id="main-navigation" className="main-nav" role="navigation" aria-label="Main Navigation">
        {NAV_ITEMS.map((i) => (
          <Link key={i.slug} to={`/category/${i.slug}`} className="nav-link" onClick={closeMenu}>
            {i.label}
          </Link>
        ))}
        <Link to="/" className="nav-link" onClick={closeMenu}>Home</Link>
        <Link to="/products" className="nav-link" onClick={closeMenu}>Products</Link>
      </nav>
    </motion.header>
  )
}
