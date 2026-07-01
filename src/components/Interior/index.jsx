// src/components/Interior/index.jsx
import React, { useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useCarStore from '../../Store/useCarStore';
import useSound from '../../Hooks/useSound';

const interiorColors = [
  { name: 'Nero', hex: '#1a1a1a' },
  { name: 'Rosso', hex: '#8b0000' },
  { name: 'Beige', hex: '#c8b89a' },
  { name: 'Bianco', hex: '#f0ece4' },
  { name: 'Blu', hex: '#1a2a4a' },
  { name: 'Tabacco', hex: '#6b4423' },
  { name: 'Grigio', hex: '#555555' },
  { name: 'Verde', hex: '#1a3a1a' },
];

const interiorMaterials = ['leather', 'alcantara', 'carbon-leather', 'suede'];
const stitchingColors = ['#c9a84c', '#ff2800', '#ffffff', '#0033cc', '#00ff41', '#ff6b00'];
const seatStyles = ['sport', 'comfort', 'racing', 'luxury'];
const dashboardFinishes = ['carbon-fiber', 'aluminum', 'piano-black', 'wood'];

export default function Interior() {
  const activeConfigSection = useCarStore((s) => s.activeConfigSection);
  const interiorColor = useCarStore((s) => s.interiorColor);
  const interiorMaterial = useCarStore((s) => s.interiorMaterial);
  const stitchingColor = useCarStore((s) => s.stitchingColor);
  const seatStyle = useCarStore((s) => s.seatStyle);
  const dashboardFinish = useCarStore((s) => s.dashboardFinish);
  const ambientLightColor = useCarStore((s) => s.ambientLightColor);
  const setInteriorColor = useCarStore((s) => s.setInteriorColor);
  const setInteriorMaterial = useCarStore((s) => s.setInteriorMaterial);
  const setStitchingColor = useCarStore((s) => s.setStitchingColor);
  const setSeatStyle = useCarStore((s) => s.setSeatStyle);
  const setDashboardFinish = useCarStore((s) => s.setDashboardFinish);
  const setAmbientLightColor = useCarStore((s) => s.setAmbientLightColor);
  const { playClick } = useSound();

  if (activeConfigSection !== 'interior') return null;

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
        {/* Interior Color */}
        <h4 style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
          Interior Color
        </h4>
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
          {interiorColors.map((color) => (
            <button
              key={color.hex}
              onClick={() => {
                playClick();
                setInteriorColor(color.hex);
              }}
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: color.hex,
                border: interiorColor === color.hex ? '3px solid #c9a84c' : '2px solid rgba(255,255,255,0.15)',
                cursor: 'pointer',
                boxShadow: interiorColor === color.hex ? '0 0 15px rgba(201,168,76,0.4)' : 'none',
                transition: 'all 0.2s ease',
              }}
              title={color.name}
              aria-label={`${color.name} interior`}
            />
          ))}
        </div>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '0.75rem' }}>
          {/* Interior Material */}
          <div style={{ display: 'flex', gap: '0.3rem', alignItems: 'center' }}>
            <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Material</span>
            {interiorMaterials.map((mat) => (
              <button
                key={mat}
                onClick={() => {
                  playClick();
                  setInteriorMaterial(mat);
                }}
                style={{
                  padding: '0.3rem 0.6rem',
                  borderRadius: 16,
                  fontSize: '0.6rem',
                  fontWeight: 500,
                  textTransform: 'capitalize',
                  background: interiorMaterial === mat ? 'rgba(201,168,76,0.2)' : 'rgba(255,255,255,0.04)',
                  border: interiorMaterial === mat ? '1px solid rgba(201,168,76,0.4)' : '1px solid rgba(255,255,255,0.08)',
                  color: interiorMaterial === mat ? '#c9a84c' : 'rgba(255,255,255,0.6)',
                  cursor: 'pointer',
                }}
              >
                {mat}
              </button>
            ))}
          </div>

          {/* Seat Style */}
          <div style={{ display: 'flex', gap: '0.3rem', alignItems: 'center' }}>
            <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Seats</span>
            {seatStyles.map((style) => (
              <button
                key={style}
                onClick={() => {
                  playClick();
                  setSeatStyle(style);
                }}
                style={{
                  padding: '0.3rem 0.6rem',
                  borderRadius: 16,
                  fontSize: '0.6rem',
                  fontWeight: 500,
                  textTransform: 'capitalize',
                  background: seatStyle === style ? 'rgba(201,168,76,0.2)' : 'rgba(255,255,255,0.04)',
                  border: seatStyle === style ? '1px solid rgba(201,168,76,0.4)' : '1px solid rgba(255,255,255,0.08)',
                  color: seatStyle === style ? '#c9a84c' : 'rgba(255,255,255,0.6)',
                  cursor: 'pointer',
                }}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
          {/* Stitching Color */}
          <div style={{ display: 'flex', gap: '0.3rem', alignItems: 'center' }}>
            <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Stitching</span>
            {stitchingColors.map((color) => (
              <button
                key={color}
                onClick={() => {
                  playClick();
                  setStitchingColor(color);
                }}
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: '50%',
                  background: color,
                  border: stitchingColor === color ? '2px solid #c9a84c' : '1px solid rgba(255,255,255,0.2)',
                  cursor: 'pointer',
                  boxShadow: stitchingColor === color ? '0 0 8px rgba(201,168,76,0.3)' : 'none',
                  transition: 'all 0.2s ease',
                }}
                aria-label={`Stitching color ${color}`}
              />
            ))}
          </div>

          {/* Dashboard Finish */}
          <div style={{ display: 'flex', gap: '0.3rem', alignItems: 'center' }}>
            <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Dashboard</span>
            {dashboardFinishes.map((finish) => (
              <button
                key={finish}
                onClick={() => {
                  playClick();
                  setDashboardFinish(finish);
                }}
                style={{
                  padding: '0.3rem 0.6rem',
                  borderRadius: 16,
                  fontSize: '0.6rem',
                  fontWeight: 500,
                  textTransform: 'capitalize',
                  background: dashboardFinish === finish ? 'rgba(201,168,76,0.2)' : 'rgba(255,255,255,0.04)',
                  border: dashboardFinish === finish ? '1px solid rgba(201,168,76,0.4)' : '1px solid rgba(255,255,255,0.08)',
                  color: dashboardFinish === finish ? '#c9a84c' : 'rgba(255,255,255,0.6)',
                  cursor: 'pointer',
                }}
              >
                {finish}
              </button>
            ))}
          </div>

          {/* Ambient Light */}
          <div style={{ display: 'flex', gap: '0.3rem', alignItems: 'center' }}>
            <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Ambient</span>
            <input
              type="color"
              value={ambientLightColor}
              onChange={(e) => {
                playClick();
                setAmbientLightColor(e.target.value);
              }}
              style={{ width: 24, height: 24, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.2)', cursor: 'pointer', padding: 0 }}
              aria-label="Ambient light color"
            />
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}