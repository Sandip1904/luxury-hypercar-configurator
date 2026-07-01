// src/components/Navbar/index.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import { FiVolume2, FiVolumeX } from 'react-icons/fi';
import useCarStore from '../../Store/useCarStore';
import useSound from '../../Hooks/useSound';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/configurator', label: 'Configurator' },
  { path: '/gallery', label: 'Gallery' },
  { path: '/specs', label: 'Specifications' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const soundEnabled = useCarStore((s) => s.soundEnabled);
  const toggleSound = useCarStore((s) => s.toggleSound);
  const { playClick } = useSound();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = useCallback(() => {
    playClick();
    setMobileOpen(false);
  }, [playClick]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: scrolled ? '0.75rem 2rem' : '1.25rem 2rem',
        background: scrolled
          ? 'rgba(5,5,5,0.85)'
          : 'linear-gradient(180deg, rgba(5,5,5,0.7) 0%, rgba(5,5,5,0) 100%)',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
        transition: 'all 0.4s cubic-bezier(0.4,0,0.2,1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
      role="navigation"
      aria-label="Main navigation"
    >
      <Link
        to="/"
        onClick={handleNavClick}
        style={{
          fontFamily: 'Playfair Display, serif',
          fontSize: '1.5rem',
          fontWeight: 900,
          letterSpacing: '0.12em',
          color: '#c9a84c',
          textDecoration: 'none',
        }}
        aria-label="Hypercar Home"
      >
        HYPERCAR
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="desktop-nav">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={handleNavClick}
              style={{
                fontSize: '0.8rem',
                fontWeight: 500,
                letterSpacing: '0.08em',
                color: location.pathname === link.path ? '#c9a84c' : 'rgba(255,255,255,0.7)',
                textDecoration: 'none',
                textTransform: 'uppercase',
                transition: 'color 0.3s ease',
                position: 'relative',
                padding: '0.25rem 0',
              }}
            >
              {link.label}
              {location.pathname === link.path && (
                <motion.div
                  layoutId="nav-indicator"
                  style={{
                    position: 'absolute',
                    bottom: -4,
                    left: 0,
                    right: 0,
                    height: 1.5,
                    background: '#c9a84c',
                    borderRadius: 1,
                  }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </div>

        <button
          onClick={() => {
            playClick();
            toggleSound();
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 40,
            height: 40,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            color: '#f5f5f5',
            transition: 'all 0.3s ease',
            cursor: 'pointer',
          }}
          aria-label={soundEnabled ? 'Mute sound' : 'Unmute sound'}
        >
          {soundEnabled ? <FiVolume2 size={18} /> : <FiVolumeX size={18} />}
        </button>

        <button
          onClick={() => {
            playClick();
            setMobileOpen(!mobileOpen);
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 40,
            height: 40,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            color: '#f5f5f5',
            cursor: 'pointer',
          }}
          className="mobile-menu-btn"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <HiX size={20} /> : <HiMenu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              background: 'rgba(5,5,5,0.95)',
              backdropFilter: 'blur(30px)',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
              padding: '1.5rem 2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
            }}
            className="mobile-nav-menu"
            role="menu"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={handleNavClick}
                style={{
                  fontSize: '1rem',
                  fontWeight: 500,
                  letterSpacing: '0.06em',
                  color: location.pathname === link.path ? '#c9a84c' : 'rgba(255,255,255,0.8)',
                  textDecoration: 'none',
                  padding: '0.5rem 0',
                }}
                role="menuitem"
              >
                {link.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
        }
        @media (min-width: 769px) {
          .mobile-menu-btn { display: none !important; }
          .mobile-nav-menu { display: none !important; }
        }
      `}</style>
    </motion.nav>
  );
}