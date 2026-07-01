// src/components/WheelSelector/index.jsx
import React, { useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useCarStore from '../../Store/useCarStore';
import useSound from '../../Hooks/useSound';

const wheelStyles = [
  { id: 'forged-monoblock', name: 'Forged Monoblock', preview: '#2a2a2a' },
  { id: 'carbon-fiber-wheel', name: 'Carbon Fiber', preview: '#1a1a1a' },
  { id: 'race-lightweight', name: 'Race Lightweight', preview: '#333333' },
  { id: 'classic-multi-spoke', name: 'Classic Multi-Spoke', preview: '#c0c0c0' },
  { id: 'luxury-turbine', name: 'Luxury Turbine', preview: '#888888' },
  { id: 'track-focused', name: 'Track Focused', preview: '#444444' },
];

const wheelSizes = [19, 20, 21, 22];
const caliperColors = [
  { name: 'Red', hex: '#ff2800' },
  { name: 'Yellow', hex: '#ffdc00' },
  { name: 'Gold', hex: '#c9a84c' },
  { name: 'Black', hex: '#1a1a1a' },
  { name: 'Silver', hex: '#c0c0c0' },
  { name: 'Blue', hex: '#0033cc' },
  { name: 'Green', hex: '#00cc44' },
  { name: 'Orange', hex: '#ff6b00' },
];

export default function WheelSelector() {
  const activeConfigSection = useCarStore((s) => s.activeConfigSection);
  const wheelStyle = useCarStore((s) => s.wheelStyle);
  const wheelSize = useCarStore((s) => s.wheelSize);
  const wheelColor = useCarStore((s) => s.wheelColor);
  const caliperColor = useCarStore((s) => s.caliperColor);
  const setWheelStyle = useCarStore((s) => s.setWheelStyle);
  const setWheelSize = useCarStore((s) => s.setWheelSize);
  const setWheelColor = useCarStore((s) => s.setWheelColor);
  const setCaliperColor = useCarStore((s) => s.setCaliperColor);
  const { playClick } = useSound();

  if (activeConfigSection !== 'wheels') return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 30 }}
        transition={{ duration: 0.4 }}
        style={{
          position: 'fixed',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 30,
          background: 'rgba(15,15,15,0.85)',
          backdropFilter: 'blur(24px)',
          borderRadius: 20,
          border: '1px solid rgba(255,255,255,0.08)',
          padding: '1.25rem',
          maxWidth: '90vw',
          width: 650,
          boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
        }}
      >
        <h4 style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
          Wheel Style
        </h4>
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
          {wheelStyles.map((style) => (
            <motion.button
              key={style.id}
              onClick={() => {
                playClick();
                setWheelStyle(style.id);
              }}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1rem',
                borderRadius: 14,
                background: wheelStyle === style.id ? 'rgba(201,168,76,0.15)' : 'rgba(255,255,255,0.03)',
                border: wheelStyle === style.id ? '1px solid rgba(201,168,76,0.4)' : '1px solid rgba(255,255,255,0.06)',
                cursor: 'pointer',
                flexShrink: 0,
                minWidth: 100,
                transition: 'all 0.2s ease',
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  background: `radial-gradient(circle at 30% 30%, ${style.preview}, #111)`,
                  border: '3px solid rgba(255,255,255,0.2)',
                  boxShadow: wheelStyle === style.id ? '0 0 20px rgba(201,168,76,0.3)' : 'none',
                }}
              />
              <span style={{ fontSize: '0.6rem', fontWeight: 500, color: wheelStyle === style.id ? '#c9a84c' : 'rgba(255,255,255,0.6)', letterSpacing: '0.03em', textAlign: 'center' }}>
                {style.name}
              </span>
            </motion.button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
          {/* Wheel Size */}
          <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
            <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Size</span>
            {wheelSizes.map((size) => (
              <button
                key={size}
                onClick={() => {
                  playClick();
                  setWheelSize(size);
                }}
                style={{
                  padding: '0.35rem 0.7rem',
                  borderRadius: 20,
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  background: wheelSize === size ? 'rgba(201,168,76,0.2)' : 'rgba(255,255,255,0.04)',
                  border: wheelSize === size ? '1px solid rgba(201,168,76,0.4)' : '1px solid rgba(255,255,255,0.08)',
                  color: wheelSize === size ? '#c9a84c' : 'rgba(255,255,255,0.6)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                {size}&quot;
              </button>
            ))}
          </div>

          {/* Wheel Color */}
          <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
            <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Wheel Color</span>
            <input
              type="color"
              value={wheelColor}
              onChange={(e) => {
                playClick();
                setWheelColor(e.target.value);
              }}
              style={{ width: 30, height: 30, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.2)', cursor: 'pointer', padding: 0 }}
              aria-label="Wheel color"
            />
          </div>

          {/* Caliper Colors */}
          <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
            <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Calipers</span>
            {caliperColors.map((caliper) => (
              <button
                key={caliper.hex}
                onClick={() => {
                  playClick();
                  setCaliperColor(caliper.hex);
                }}
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  background: caliper.hex,
                  border: caliperColor === caliper.hex ? '2px solid #c9a84c' : '2px solid rgba(255,255,255,0.2)',
                  cursor: 'pointer',
                  boxShadow: caliperColor === caliper.hex ? '0 0 10px rgba(201,168,76,0.4)' : 'none',
                  transition: 'all 0.2s ease',
                }}
                title={caliper.name}
                aria-label={`${caliper.name} caliper`}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}