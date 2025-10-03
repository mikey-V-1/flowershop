import React from 'react'
import { motion } from 'framer-motion'
import '../styles/footer.css'

export default function Footer() {
  return (
    <motion.footer
      className="site-footer"
      initial={{ y: 40, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="footer-inner">
        <div>Worldwide Delivery · 100% Safe Payments · Help Center</div>
        <div className="copyright">© {new Date().getFullYear()} Flower Shop</div>
      </div>
    </motion.footer>
  )
}
