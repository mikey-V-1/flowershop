import React from 'react'
import { motion } from 'framer-motion'
import '../styles/home.css'

import heroImg from '../assets/hero.jpg'
import HomeFooter from '../components/HomeFooter'
import products from '../data/products'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
     <motion.div 
      className="birthday-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >

      <section className="intro">
        <h2>Make Birthday Moments Special with Amazing Birthday Gifts</h2>
        <p>
          Birthdays come once a year, and that is why it is essential to spend the day in a grand way. 
          People love to enjoy this day with friends and family. Buy the best birthday gifts online and 
          wish to make this day a special and surprising one.
        </p>
      </section>

      <section className="features">
        <div>🌐 Worldwide Delivery</div>
        <div>💳 100% Safe & Secure Payments</div>
        <div>💬 Dedicated Help Center</div>
      </section>

      <motion.section 
        className="products"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h3>Memorable Birthday Gifts</h3>
        <div className="product-grid">
          {products.map((p) => (
            <Link to={`/product/${p.id}`} key={p.id} className="product-card">
              <img src={p.img} alt={p.title} />
              <p>{p.title} - {p.price}</p>
            </Link>
          ))}
        </div>
      </motion.section>

      <HomeFooter />
    </motion.div>
  )
}
