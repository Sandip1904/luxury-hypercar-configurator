// src/components/Footer/index.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FiInstagram, FiYoutube, FiTwitter } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer
      style={{
        background: '#050505',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '3rem 2rem 1.5rem',
        color: 'rgba(255,255,255,0.6)',
      }}
      role="contentinfo"
    >
      <div
        style={{
          maxWidth: 1400,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2rem',
        }}
      >
        <div>
          <div
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: '1.3rem',
              fontWeight: 900,
              letterSpacing: '0.1em',
              color: '#c9a84c',
              marginBottom: '0.75rem',
            }}
          >
            HYPERCAR
          </div>
          <p style={{ fontSize: '0.8rem', lineHeight: 1.6, maxWidth: 250 }}>
            The ultimate luxury hypercar configurator. Build your dream car with unparalleled precision and craftsmanship.
          </p>
        </div>
        <div>
          <h4 style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.1em', color: '#f5f5f5', marginBottom: '1rem', textTransform: 'uppercase' }}>Explore</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <Link to="/configurator" style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', transition: 'color 0.3s' }}>Configurator</Link>
            <Link to="/gallery" style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', transition: 'color 0.3s' }}>Gallery</Link>
            <Link to="/specs" style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', transition: 'color 0.3s' }}>Specifications</Link>
          </div>
        </div>
        <div>
          <h4 style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.1em', color: '#f5f5f5', marginBottom: '1rem', textTransform: 'uppercase' }}>Connect</h4>
          <div style={{ display: 'flex', gap: '1rem' }}>
            {[FiInstagram, FiYoutube, FiTwitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label={`Social media link ${i + 1}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'rgba(255,255,255,0.6)',
                  transition: 'all 0.3s ease',
                }}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div
        style={{
          maxWidth: 1400,
          margin: '2rem auto 0',
          paddingTop: '1.5rem',
          borderTop: '1px solid rgba(255,255,255,0.04)',
          fontSize: '0.7rem',
          color: 'rgba(255,255,255,0.3)',
          textAlign: 'center',
        }}
      >
        &copy; {new Date().getFullYear()} Hypercar Configurator. All rights reserved.
      </div>
    </footer>
  );
}