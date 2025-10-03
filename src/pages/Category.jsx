import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import products from '../data/products'
import '../styles/products.css'

export default function Category() {
  const { slug } = useParams()
  const filtered = products.filter((p) => p.category === slug)
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: 24 }}>
      <h2>{slug?.charAt(0).toUpperCase() + slug?.slice(1)} Products</h2>
      {filtered.length === 0 ? (
        <p>No products found for <strong>{slug}</strong></p>
      ) : (
        <div className="grid">
          {filtered.map((p) => (
            <Link key={p.id} to={`/product/${p.id}`} className="card">
              <img src={p.img} alt={p.title} />
              <div className="meta">
                <h4>{p.title}</h4>
                <div className="price">{p.price}</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </motion.div>
  )
}
