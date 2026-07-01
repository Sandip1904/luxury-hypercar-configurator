// src/components/Hotspots/index.jsx
import React, { useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiInfo } from 'react-icons/fi';
import useCarStore from '../../Store/useCarStore';
import useSound from '../../Hooks/useSound';

const hotspots = [
  { id: 'engine', position: { top: '35%', left: '50%' }, label: 'Engine', description: 'Quad-turbocharged 8.0L W16 hybrid powertrain delivering over 1,500 horsepower with instant electric torque. Features plasma-sprayed cylinder liners and titanium connecting rods.' },
  { id: 'brakes', position: { top: '55%', left: '20%' }, label: 'Brakes', description: 'Carbon-ceramic brake system with 420mm front discs and 6-piston monoblock calipers. Delivers consistent stopping power from 400+ km/h with zero fade.' },
  { id: 'aerodynamics', position: { top: '25%', left: '50%' }, label: 'Aerodynamics', description: 'Active aerodynamic system with deployable rear wing, front splitter, and diffuser. Generates up to 800kg of downforce at top speed.' },
  { id: 'suspension', position: { top: '55%', left: '80%' }, label: 'Suspension', description: 'Active pushrod suspension with magnetorheological dampers. Adjustable ride height with 5 preset modes from Track to Comfort.' },
  { id: 'interior-spot', position: { top: '40%', left: '50%' }, label: 'Cockpit', description: 'Driver-focused cockpit with full digital instrumentation, carbon fiber monocoque, and hand-stitched leather throughout. Features a 15-inch curved display.' },
  { id: 'wheels-spot', position: { top: '60%', left: '25%' }, label: 'Wheels & Tires', description: 'Forged magnesium wheels with Michelin Pilot Sport Cup 2 R tires. Central locking mechanism for quick changes during track sessions.' },
];

export default function Hotspots() {
  const activeHotspot = useCarStore((s) => s.activeHotspot);
  const setActiveHotspot = useCarStore((s) => s.setActiveHotspot);
  const { playClick } = useSound();

  const handleHotspotClick = useCallback(
    (id) => {
      playClick();
      setActiveHotspot(activeHotspot === id ? null : id);
    },
    [playClick, activeHotspot, setActiveHotspot]
  );

  return (
    <>
      {/* Hotspot Dots */}
      {hotspots.map((spot) => (
        <motion.button
          key={spot.id}
          onClick={() => handleHotspotClick(spot.id)}
          whileHover={{ scale: 1.5 }}
          animate={{
            scale: activeHotspot === spot.id ? [1, 1.3, 1] : 1,
            boxShadow:
              activeHotspot === spot.id
                ? '0 0 0 8px rgba(201,168,76,0.2), 0 0 20px rgba(201,168,76,0.4)'
                : '0 0 0 4px rgba(255,255,255,0.15)',
          }}
          transition={{ duration: 1.5, repeat: activeHotspot === spot.id ? Infinity : 0 }}
          style={{
            position: 'fixed',
            top: spot.position.top,
            left: spot.position.left,
            width: 16,
            height: 16,
            borderRadius: '50%',
            background: activeHotspot === spot.id ? '#c9a84c' : 'rgba(255,255,255,0.6)',
            border: '2px solid rgba(0,0,0,0.5)',
            cursor: 'pointer',
            zIndex: 25,
            transform: 'translate(-50%, -50%)',
          }}
          aria-label={`${spot.label} information`}
          title={spot.label}
        />
      ))}

      {/* Info Panel */}
      <AnimatePresence>
        {activeHotspot && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              bottom: '6rem',
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 33,
              background: 'rgba(15,15,15,0.9)',
              backdropFilter: 'blur(30px)',
              borderRadius: 16,
              border: '1px solid rgba(255,255,255,0.08)',
              padding: '1.25rem 1.5rem',
              maxWidth: 450,
              width: '90%',
              boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <FiInfo size={14} color="#c9a84c" />
                  <h4 style={{ fontSize: '0.8rem', fontWeight: 700, color: '#c9a84c', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                    {hotspots.find((h) => h.id === activeHotspot)?.label}
                  </h4>
                </div>
                <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.6, fontWeight: 300 }}>
                  {hotspots.find((h) => h.id === activeHotspot)?.description}
                </p>
              </div>
              <button
                onClick={() => setActiveHotspot(null)}
                style={{ color: 'rgba(255,255,255,0.4)', cursor: 'pointer', flexShrink: 0 }}
                aria-label="Close information"
              >
                <FiX size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}