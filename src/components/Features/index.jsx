// src/components/Features/index.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FiZap, FiTool, FiCamera, FiLayers } from 'react-icons/fi';
import useGSAPScroll from '../../Hooks/useGSAPScroll';

const featuresList = [
  {
    icon: FiZap,
    title: 'Performance Engineering',
    description: 'Over 1,500 horsepower from a quad-turbocharged hybrid powertrain. 0-100 km/h in under 2 seconds.',
  },
  {
    icon: FiTool,
    title: 'Bespoke Craftsmanship',
    description: 'Hand-stitched Italian leather, forged carbon fiber, and aerospace-grade aluminum throughout.',
  },
  {
    icon: FiCamera,
    title: '3D Visualization',
    description: 'Photorealistic real-time rendering with ray-traced reflections and dynamic HDRI lighting.',
  },
  {
    icon: FiLayers,
    title: 'Infinite Customization',
    description: 'Millions of color combinations, material options, and performance configurations available.',
  },
];

function FeatureCard({ icon: Icon, title, description, index }) {
  const { ref, triggerRef } = useGSAPScroll({ delay: index * 0.15 });

  return (
    <motion.div
      ref={triggerRef}
      style={{
        background: 'rgba(20,20,20,0.6)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: 20,
        padding: '2.5rem 2rem',
        textAlign: 'center',
        transition: 'all 0.4s ease',
      }}
      whileHover={{
        borderColor: 'rgba(201,168,76,0.3)',
        boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
        y: -4,
      }}
    >
      <div ref={ref}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 56,
            height: 56,
            borderRadius: 16,
            background: 'linear-gradient(135deg, rgba(201,168,76,0.2), rgba(201,168,76,0.05))',
            marginBottom: '1.5rem',
          }}
        >
          <Icon size={24} color="#c9a84c" />
        </div>
        <h3
          style={{
            fontSize: '1.1rem',
            fontWeight: 700,
            letterSpacing: '0.04em',
            color: '#f5f5f5',
            marginBottom: '0.75rem',
          }}
        >
          {title}
        </h3>
        <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, fontWeight: 300 }}>
          {description}
        </p>
      </div>
    </motion.div>
  );
}

export default function Features() {
  return (
    <section
      style={{
        padding: '6rem 2rem',
        background: '#050505',
      }}
      aria-label="Features"
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <p style={{ fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.2em', color: '#c9a84c', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
            Why Choose Hypercar
          </p>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 900, color: '#f5f5f5', letterSpacing: '0.04em' }}>
            Excellence in Every Detail
          </h2>
        </motion.div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {featuresList.map((feature, i) => (
            <FeatureCard key={i} {...feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}