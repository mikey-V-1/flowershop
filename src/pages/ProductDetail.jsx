import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import products from '../data/products'
import '../styles/product-detail.css'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function ProductDetail() {
  const { id } = useParams()
  const product = products.find((p) => p.id === id)
  const [isOpen, setIsOpen] = useState(false)

  function openLightbox() { setIsOpen(true) }
  function closeLightbox() { setIsOpen(false) }

  if (!product) return <div style={{ padding: 24 }}>Product not found</div>

  return (
    <motion.div className="product-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="product-grid">
        <div className="media">
          <img src={product.img} alt={product.title} onClick={openLightbox} style={{cursor:'zoom-in'}} />
        </div>
        <div className="info">
          <h1>{product.title}</h1>
          <div className="price">{product.price}</div>
          <p className="desc">{product.description}</p>
          <div className="actions">
            <button className="btn primary">Buy Now</button>
            <button className="btn">Add to Cart</button>
          </div>
          <Link to="/">← Back to Home</Link>
        </div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.img src={product.img} alt={product.title} className="lightbox-img" initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} />
            <button className="lightbox-close" onClick={closeLightbox}>✕</button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
