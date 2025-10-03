import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import products from '../data/products'
import '../styles/product-detail.css'

export default function ProductDetail() {
  const { id } = useParams()
  const product = products.find((p) => p.id === id)
  const [isOpen, setIsOpen] = useState(false)
  const [index, setIndex] = useState(0)
  const [selectedCombo, setSelectedCombo] = useState(null)

  function prev() { setIndex((i) => (i - 1 + product.images.length) % product.images.length) }
  function next() { setIndex((i) => (i + 1) % product.images.length) }
  function openLightbox() { setIsOpen(true) }
  function closeLightbox() { setIsOpen(false) }

  function openLightbox() { setIsOpen(true) }
  function closeLightbox() { setIsOpen(false) }

  if (!product) return <div style={{ padding: 24 }}>Product not found</div>

  return (
    <motion.div className="product-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="product-grid">
        <div className="media">
          <div className="main-media">
            <button className="media-nav left" onClick={prev} aria-label="previous">‹</button>
            <img src={product.images[index]} alt={product.title} onClick={openLightbox} style={{cursor:'zoom-in'}} />
            <button className="media-nav right" onClick={next} aria-label="next">›</button>
          </div>

          <div className="thumbs">
            {product.images.map((src, i) => (
              <img key={src} src={src} alt={`thumb-${i}`} className={i === index ? 'active' : ''} onClick={() => setIndex(i)} />
            ))}
          </div>
        </div>
        <div className="info">
          <h1>{product.title}</h1>
          <div className="price">{product.price}</div>
          <p className="desc">{product.description}</p>
          <div className="actions">
            <div className="combos">
              {product.combos && product.combos.length > 0 && (
                <>
                  <h4>Available Combos</h4>
                  <div className="combo-list">
                    {product.combos.map((c) => (
                      <button key={c.id} className={`combo ${selectedCombo?.id === c.id ? 'selected' : ''}`} onClick={() => setSelectedCombo(c)}>
                        <img src={c.img} alt={c.title} />
                        <div>
                          <div>{c.title}</div>
                          <div className="price">{c.price}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="cta">
              <button className="btn primary">Buy Now</button>
              <button className="btn">Add to Cart</button>
            </div>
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
