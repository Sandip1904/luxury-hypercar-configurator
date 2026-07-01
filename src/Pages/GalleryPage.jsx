// src/Pages/GalleryPage.jsx
import React from 'react';
import { motion } from 'framer-motion';
import LazyImage from '../components/Utilities/LazyImage';

const galleryImages = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  src: `https://images.unsplash.com/photo-${1503376780353 + i * 1111}?auto=format&fit=crop&w=800&q=80`,
  alt: `Hypercar gallery image ${i + 1}`,
  title: ['Front Profile', 'Rear View', 'Interior Detail', 'Engine Bay', 'Track Action', 'Side Profile', 'Wheel Close-up', 'Carbon Detail', 'Night Shot', 'Cockpit View', 'Aero Elements', 'Luxury Interior'][i],
}));

export default function GalleryPage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        minHeight: '100vh',
        paddingTop: '6rem',
        background: '#050505',
      }}
    >
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '2rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <p style={{ fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.2em', color: '#c9a84c', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
            Visual Showcase
          </p>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, color: '#f5f5f5' }}>
            Gallery
          </h1>
        </motion.div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1rem',
          }}
        >
          {galleryImages.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ scale: 1.02, y: -4 }}
              style={{
                borderRadius: 16,
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,0.06)',
                aspectRatio: '16/10',
                position: 'relative',
                cursor: 'pointer',
              }}
            >
              <LazyImage
                src={img.src}
                alt={img.alt}
                style={{ width: '100%', height: '100%' }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: '1rem',
                  background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                }}
              >
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#f5f5f5', letterSpacing: '0.04em' }}>
                  {img.title}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.main>
  );
}