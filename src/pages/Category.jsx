import React from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Category() {
  const { slug } = useParams()
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: 24 }}>
      <h2>{slug?.charAt(0).toUpperCase() + slug?.slice(1)} Products</h2>
      <p>This is a placeholder category page for <strong>{slug}</strong>. Replace with real content as needed.</p>
    </motion.div>
  )
}
