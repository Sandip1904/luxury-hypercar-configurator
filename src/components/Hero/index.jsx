// src/components/Hero/index.jsx
import React, { useEffect, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Environment, Float, MeshDistortMaterial, Sphere } from '@react-three/drei';
import gsap from 'gsap';
import useParallax from '../../Hooks/useParallax';
import useSound from '../../Hooks/useSound';

function FloatingParticles({ count = 60 }) {
  const particles = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        position: [
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 12,
          (Math.random() - 0.5) * 8,
        ],
        scale: Math.random() * 0.06 + 0.02,
        speed: Math.random() * 0.3 + 0.1,
        phase: Math.random() * Math.PI * 2,
      });
    }
    return arr;
  }, [count]);

  return (
    <group>
      {particles.map((p, i) => (
        <Float key={i} speed={p.speed} rotationIntensity={0.2} floatIntensity={0.5}>
          <Sphere args={[p.scale, 8, 8]} position={p.position}>
            <MeshDistortMaterial
              color="#c9a84c"
              emissive="#c9a84c"
              emissiveIntensity={0.4}
              roughness={0.3}
              metalness={0.8}
              distort={0.3}
              speed={1.5}
            />
          </Sphere>
        </Float>
      ))}
    </group>
  );
}

function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      style={{ position: 'absolute', inset: 0, zIndex: 0 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
    >
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#c9a84c" />
      <pointLight position={[-10, -5, -5]} intensity={0.5} color="#1e3a8a" />
      <FloatingParticles count={80} />
      <Environment preset="night" />
    </Canvas>
  );
}

export default function Hero() {
  const heroRef = useParallax(0.015);
  const titleRef = useRef(null);
  const { playClick } = useSound();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1.5, ease: 'power3.out', delay: 0.8 }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: 'radial-gradient(ellipse at center, #0d0d0d 0%, #020202 100%)',
        textAlign: 'center',
        padding: '2rem',
      }}
      aria-label="Hero section"
    >
      <HeroScene />
      <div style={{ position: 'relative', zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        >
          <p
            style={{
              fontSize: '0.75rem',
              fontWeight: 500,
              letterSpacing: '0.25em',
              color: '#c9a84c',
              textTransform: 'uppercase',
              marginBottom: '1rem',
            }}
          >
            The Art of Automotive Excellence
          </p>
        </motion.div>
        <h1
          ref={titleRef}
          style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: 'clamp(3rem, 8vw, 7rem)',
            fontWeight: 900,
            letterSpacing: '0.06em',
            color: '#f5f5f5',
            lineHeight: 1.1,
            marginBottom: '1.5rem',
            textShadow: '0 0 80px rgba(201,168,76,0.15)',
          }}
        >
          HYPERCAR
          <br />
          <span style={{ fontSize: '0.4em', fontWeight: 400, letterSpacing: '0.15em', color: 'rgba(255,255,255,0.5)' }}>
            CONFIGURATOR
          </span>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          style={{
            fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)',
            color: 'rgba(255,255,255,0.6)',
            maxWidth: 550,
            margin: '0 auto 2.5rem',
            lineHeight: 1.7,
            fontWeight: 300,
          }}
        >
          Craft your ultimate driving machine with unparalleled precision. Every detail, every curve, every material — yours to command.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <Link
            to="/configurator"
            onClick={playClick}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '1.1rem 2.8rem',
              background: 'linear-gradient(135deg, #c9a84c 0%, #a68a3a 100%)',
              color: '#0a0a0a',
              borderRadius: '50px',
              fontSize: '0.85rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              transition: 'all 0.4s cubic-bezier(0.25,0.1,0.25,1)',
              boxShadow: '0 12px 40px rgba(201,168,76,0.3)',
            }}
            aria-label="Launch configurator"
          >
            Configure Now
          </Link>
          <Link
            to="/specs"
            onClick={playClick}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '1.1rem 2.8rem',
              background: 'transparent',
              color: '#f5f5f5',
              borderRadius: '50px',
              fontSize: '0.85rem',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              border: '1px solid rgba(255,255,255,0.2)',
              transition: 'all 0.4s ease',
            }}
            aria-label="View specifications"
          >
            Explore Specs
          </Link>
        </motion.div>
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        style={{
          position: 'absolute',
          bottom: '2rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          zIndex: 2,
        }}
      >
        <span style={{ fontSize: '0.65rem', letterSpacing: '0.15em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ width: 1, height: 30, background: 'rgba(255,255,255,0.2)', borderRadius: 1 }}
        />
      </motion.div>
    </section>
  );
}