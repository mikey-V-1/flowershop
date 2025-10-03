import React from 'react'
import { motion } from 'framer-motion'
import '../styles/products.css'

const demo = [
  { id: 1, title: 'Bedazzled Orchids & Roses Vase', price: '₹1,099', img: '/src/assets/product1.jpg' },
  { id: 2, title: 'Red Velvet Cake', price: '₹799', img: '/src/assets/product2.jpg' },
  { id: 3, title: 'Personalised Bouquet', price: '₹949', img: '/src/assets/product3.jpg' },
  { id: 4, title: 'Whimsy Mug', price: '₹349', img: '/src/assets/product4.jpg' }
]

export default function Products() {
  return (
    <div className="products-page">
      <h2>Memorable Birthday Gifts</h2>
      <div className="grid">
        {demo.map((p, i) => (
          <motion.article
            key={p.id}
            className="card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <img src={p.img} alt={p.title} />
            <div className="meta">
              <h4>{p.title}</h4>
              <div className="price">{p.price}</div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  )
}
