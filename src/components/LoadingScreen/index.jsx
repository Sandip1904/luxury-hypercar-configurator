// src/components/LoadingScreen/index.jsx
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useAnimationStore from '../../Store/useAnimationStore';

const LoadingScreen = React.memo(() => {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const setLoadingComplete = useAnimationStore((s) => s.setLoadingComplete);

  useEffect(() => {
    const duration = 2000;
    const interval = 30;
    const steps = duration / interval;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const eased = 1 - Math.pow(1 - step / steps, 3);
      setProgress(Math.min(eased * 100, 100));
      if (step >= steps) {
        clearInterval(timer);
        setTimeout(() => {
          setVisible(false);
          setLoadingComplete(true);
        }, 400);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [setLoadingComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            background: 'radial-gradient(ellipse at center, #0d0d0d 0%, #050505 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'Montserrat, Inter, sans-serif',
          }}
          role="status"
          aria-label="Loading"
          aria-live="polite"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            style={{ textAlign: 'center' }}
          >
            <div
              style={{
                fontSize: 'clamp(2rem, 5vw, 4rem)',
                fontFamily: 'Playfair Display, serif',
                fontWeight: 900,
                letterSpacing: '0.15em',
                color: '#c9a84c',
                marginBottom: '2rem',
                textShadow: '0 0 40px rgba(201,168,76,0.3)',
              }}
            >
              HYPERCAR
            </div>
            <div
              style={{
                width: '280px',
                height: '2px',
                background: 'rgba(255,255,255,0.1)',
                borderRadius: '1px',
                overflow: 'hidden',
                margin: '0 auto',
              }}
            >
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1, ease: 'linear' }}
                style={{
                  height: '100%',
                  background: 'linear-gradient(90deg, #c9a84c, #d4b85f, #c9a84c)',
                  borderRadius: '1px',
                  boxShadow: '0 0 20px rgba(201,168,76,0.5)',
                }}
              />
            </div>
            <div
              style={{
                marginTop: '1rem',
                fontSize: '0.75rem',
                color: 'rgba(255,255,255,0.5)',
                letterSpacing: '0.15em',
                fontWeight: 300,
              }}
            >
              {Math.round(progress)}%
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
});

LoadingScreen.displayName = 'LoadingScreen';
export default LoadingScreen;