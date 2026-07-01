// src/components/Performance/index.jsx
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiZap, FiActivity, FiClock, FiTrendingUp } from 'react-icons/fi';
import useCarStore from '../../Store/useCarStore';
import useAnimationStore from '../../Store/useAnimationStore';
import useSound from '../../Hooks/useSound';

const performanceData = {
  horsepower: { value: '1,578', unit: 'HP', icon: FiZap },
  torque: { value: '1,600', unit: 'Nm', icon: FiActivity },
  topSpeed: { value: '412', unit: 'km/h', icon: FiTrendingUp },
  zeroToSixty: { value: '1.9', unit: 'seconds', icon: FiClock },
  quarterMile: { value: '8.6', unit: 'seconds', icon: FiClock },
  weight: { value: '1,250', unit: 'kg', icon: FiActivity },
  powerToWeight: { value: '1.26', unit: 'HP/kg', icon: FiZap },
  driveType: { value: 'AWD', unit: '', icon: FiTrendingUp },
  transmission: { value: '8-Speed DCT', unit: '', icon: FiActivity },
  dragCoefficient: { value: '0.33', unit: 'Cd', icon: FiTrendingUp },
};

export default function Performance() {
  const showPerformancePanel = useCarStore((s) => s.showPerformancePanel);
  const togglePerformancePanel = useCarStore((s) => s.togglePerformancePanel);
  const engineRPM = useAnimationStore((s) => s.engineRPM);
  const engineRunning = useAnimationStore((s) => s.engineRunning);
  const { playClick } = useSound();

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        onClick={() => {
          playClick();
          togglePerformancePanel();
        }}
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          zIndex: 35,
          padding: '0.7rem 1.2rem',
          borderRadius: 30,
          background: showPerformancePanel
            ? 'rgba(201,168,76,0.2)'
            : 'rgba(15,15,15,0.75)',
          backdropFilter: 'blur(20px)',
          border: showPerformancePanel
            ? '1px solid rgba(201,168,76,0.4)'
            : '1px solid rgba(255,255,255,0.1)',
          color: showPerformancePanel ? '#c9a84c' : 'rgba(255,255,255,0.6)',
          fontSize: '0.7rem',
          fontWeight: 600,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
        }}
        aria-label={showPerformancePanel ? 'Hide performance' : 'Show performance'}
      >
        <FiZap size={14} />
        Performance
        {engineRunning && (
          <span style={{ fontSize: '0.6rem', color: '#ff4500', fontWeight: 700 }}>
            {Math.round(engineRPM)} RPM
          </span>
        )}
      </motion.button>

      {/* Performance Panel */}
      <AnimatePresence>
        {showPerformancePanel && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            style={{
              position: 'fixed',
              bottom: '5rem',
              right: '2rem',
              zIndex: 34,
              background: 'rgba(15,15,15,0.9)',
              backdropFilter: 'blur(30px)',
              borderRadius: 20,
              border: '1px solid rgba(255,255,255,0.08)',
              padding: '1.5rem',
              width: 320,
              boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h4 style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', color: '#c9a84c', textTransform: 'uppercase' }}>
                Specifications
              </h4>
              <button
                onClick={() => {
                  playClick();
                  togglePerformancePanel();
                }}
                style={{ color: 'rgba(255,255,255,0.4)', cursor: 'pointer' }}
                aria-label="Close performance panel"
              >
                <FiX size={16} />
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              {Object.entries(performanceData).map(([key, data]) => {
                const Icon = data.icon;
                return (
                  <div
                    key={key}
                    style={{
                      background: 'rgba(255,255,255,0.03)',
                      borderRadius: 12,
                      padding: '0.75rem',
                      border: '1px solid rgba(255,255,255,0.04)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.3rem' }}>
                      <Icon size={12} color="#c9a84c" />
                      <span style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </span>
                    </div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#f5f5f5', letterSpacing: '0.02em' }}>
                      {data.value}
                      {data.unit && (
                        <span style={{ fontSize: '0.6rem', fontWeight: 400, color: 'rgba(255,255,255,0.4)', marginLeft: '0.25rem' }}>
                          {data.unit}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            {/* RPM Gauge */}
            {engineRunning && (
              <div style={{ marginTop: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.6rem', color: 'rgba(255,255,255,0.4)', marginBottom: '0.3rem' }}>
                  <span>RPM</span>
                  <span style={{ color: engineRPM > 8000 ? '#ff2800' : '#c9a84c', fontWeight: 700 }}>
                    {Math.round(engineRPM).toLocaleString()}
                  </span>
                </div>
                <div style={{ height: 3, background: 'rgba(255,255,255,0.1)', borderRadius: 2, overflow: 'hidden' }}>
                  <motion.div
                    animate={{ width: `${(engineRPM / 10000) * 100}%` }}
                    style={{
                      height: '100%',
                      background:
                        engineRPM > 8000
                          ? 'linear-gradient(90deg, #ff4500, #ff2800)'
                          : 'linear-gradient(90deg, #c9a84c, #d4b85f)',
                      borderRadius: 2,
                    }}
                    transition={{ duration: 0.15 }}
                  />
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}