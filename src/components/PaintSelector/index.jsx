// src/components/PaintSelector/index.jsx
import React, { useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';
import useCarStore from '../../Store/useCarStore';
import useSound from '../../Hooks/useSound';

const colorPalette = [
  { name: 'Rosso Corsa', hex: '#c41e3a', category: 'classic' },
  { name: 'Giallo Modena', hex: '#ffdc00', category: 'classic' },
  { name: 'Blu Elettrico', hex: '#0033cc', category: 'classic' },
  { name: 'Nero Daytona', hex: '#0a0a0a', category: 'classic' },
  { name: 'Bianco Avus', hex: '#f5f5f0', category: 'classic' },
  { name: 'Verde Mantis', hex: '#00ff41', category: 'vibrant' },
  { name: 'Arancio Atlas', hex: '#ff6b00', category: 'vibrant' },
  { name: 'Viola Parsifae', hex: '#6b00ff', category: 'vibrant' },
  { name: 'Rosso Dino', hex: '#ff2800', category: 'vibrant' },
  { name: 'Grigio Titanio', hex: '#888888', category: 'neutral' },
  { name: 'Argento Nurburgring', hex: '#c0c0c0', category: 'neutral' },
  { name: 'Bronzo Masaru', hex: '#8b6914', category: 'neutral' },
  { name: 'Blu Nettuno', hex: '#0d2b5e', category: 'dark' },
  { name: 'Verde British', hex: '#004225', category: 'dark' },
  { name: 'Bordeaux Pontevecchio', hex: '#4a0e1e', category: 'dark' },
  { name: 'Nero Purosangue', hex: '#020202', category: 'dark' },
];

const paintTypes = ['metallic', 'gloss', 'matte', 'pearl', 'chrome', 'candy'];
const paintFinishes = ['gloss', 'matte', 'satin'];

export default function PaintSelector() {
  const activeConfigSection = useCarStore((s) => s.activeConfigSection);
  const paintColor = useCarStore((s) => s.paintColor);
  const paintType = useCarStore((s) => s.paintType);
  const paintFinish = useCarStore((s) => s.paintFinish);
  const twoToneEnabled = useCarStore((s) => s.twoToneEnabled);
  const secondaryColor = useCarStore((s) => s.secondaryColor);
  const setPaintColor = useCarStore((s) => s.setPaintColor);
  const setPaintType = useCarStore((s) => s.setPaintType);
  const setPaintFinish = useCarStore((s) => s.setPaintFinish);
  const toggleTwoTone = useCarStore((s) => s.toggleTwoTone);
  const setSecondaryColor = useCarStore((s) => s.setSecondaryColor);
  const { playClick } = useSound();

  const handleColorSelect = useCallback(
    (hex) => {
      playClick();
      setPaintColor(hex);
    },
    [playClick, setPaintColor]
  );

  if (activeConfigSection !== 'paint') return null;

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
          width: 700,
          boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
        }}
      >
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
          {colorPalette.map((color) => (
            <motion.button
              key={color.hex}
              onClick={() => handleColorSelect(color.hex)}
              whileHover={{ scale: 1.1, y: -4 }}
              whileTap={{ scale: 0.95 }}
              style={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                background: color.hex,
                border: paintColor === color.hex ? '3px solid #c9a84c' : '3px solid rgba(255,255,255,0.15)',
                boxShadow:
                  paintColor === color.hex
                    ? '0 0 20px rgba(201,168,76,0.5)'
                    : '0 4px 12px rgba(0,0,0,0.3)',
                cursor: 'pointer',
                flexShrink: 0,
                position: 'relative',
                transition: 'all 0.2s ease',
              }}
              aria-label={`Select ${color.name}`}
              title={color.name}
            >
              {paintColor === color.hex && (
                <FiCheck
                  size={14}
                  color={color.hex === '#f5f5f0' || color.hex === '#ffdc00' ? '#000' : '#fff'}
                  style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
                />
              )}
            </motion.button>
          ))}
          {/* Custom Color Input */}
          <label
            style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              border: '2px dashed rgba(255,255,255,0.2)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              background: 'linear-gradient(135deg, #ff0000, #ff8800, #ffff00, #00ff00, #0088ff, #8800ff, #ff0088)',
            }}
            title="Custom color"
          >
            <input
              type="color"
              value={paintColor}
              onChange={(e) => handleColorSelect(e.target.value)}
              style={{ opacity: 0, width: 0, height: 0, position: 'absolute' }}
              aria-label="Custom color picker"
            />
          </label>
        </div>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
          {/* Paint Type */}
          <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
            <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.06em', textTransform: 'uppercase', marginRight: '0.25rem' }}>Type</span>
            {paintTypes.map((type) => (
              <button
                key={type}
                onClick={() => {
                  playClick();
                  setPaintType(type);
                }}
                style={{
                  padding: '0.35rem 0.7rem',
                  borderRadius: 20,
                  fontSize: '0.65rem',
                  fontWeight: 500,
                  letterSpacing: '0.04em',
                  textTransform: 'capitalize',
                  background: paintType === type ? 'rgba(201,168,76,0.2)' : 'rgba(255,255,255,0.04)',
                  border: paintType === type ? '1px solid rgba(201,168,76,0.4)' : '1px solid rgba(255,255,255,0.08)',
                  color: paintType === type ? '#c9a84c' : 'rgba(255,255,255,0.6)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Paint Finish */}
          <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
            <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.06em', textTransform: 'uppercase', marginRight: '0.25rem' }}>Finish</span>
            {paintFinishes.map((finish) => (
              <button
                key={finish}
                onClick={() => {
                  playClick();
                  setPaintFinish(finish);
                }}
                style={{
                  padding: '0.35rem 0.7rem',
                  borderRadius: 20,
                  fontSize: '0.65rem',
                  fontWeight: 500,
                  letterSpacing: '0.04em',
                  textTransform: 'capitalize',
                  background: paintFinish === finish ? 'rgba(201,168,76,0.2)' : 'rgba(255,255,255,0.04)',
                  border: paintFinish === finish ? '1px solid rgba(201,168,76,0.4)' : '1px solid rgba(255,255,255,0.08)',
                  color: paintFinish === finish ? '#c9a84c' : 'rgba(255,255,255,0.6)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                {finish}
              </button>
            ))}
          </div>

          {/* Two-Tone Toggle */}
          <button
            onClick={() => {
              playClick();
              toggleTwoTone();
            }}
            style={{
              padding: '0.35rem 0.9rem',
              borderRadius: 20,
              fontSize: '0.65rem',
              fontWeight: 600,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              background: twoToneEnabled ? 'rgba(201,168,76,0.25)' : 'rgba(255,255,255,0.04)',
              border: twoToneEnabled ? '1px solid rgba(201,168,76,0.5)' : '1px solid rgba(255,255,255,0.08)',
              color: twoToneEnabled ? '#c9a84c' : 'rgba(255,255,255,0.5)',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            Two-Tone {twoToneEnabled ? 'ON' : 'OFF'}
          </button>

          {twoToneEnabled && (
            <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
              <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)' }}>Secondary</span>
              <input
                type="color"
                value={secondaryColor}
                onChange={(e) => {
                  playClick();
                  setSecondaryColor(e.target.value);
                }}
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  border: '2px solid rgba(255,255,255,0.2)',
                  cursor: 'pointer',
                  padding: 0,
                }}
                aria-label="Secondary color"
              />
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}