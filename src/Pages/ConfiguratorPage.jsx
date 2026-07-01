// src/Pages/ConfiguratorPage.jsx
import React, { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import CarViewer from '../components/CarViewer';
import ConfiguratorMenu from '../components/ConfiguratorMenu';
import Controls from '../components/Controls';
import Performance from '../components/Performance';
import Hotspots from '../components/Hotspots';
import LoadingScreen from '../components/LoadingScreen';

const PaintSelector = lazy(() => import('../components/PaintSelector'));
const WheelSelector = lazy(() => import('../components/WheelSelector'));
const Interior = lazy(() => import('../components/Interior'));

export default function ConfiguratorPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        background: '#050505',
      }}
    >
      <Suspense fallback={<LoadingScreen />}>
        <CarViewer />
      </Suspense>
      <ConfiguratorMenu />
      <Controls />
      <Performance />
      <Hotspots />
      <Suspense fallback={null}>
        <PaintSelector />
        <WheelSelector />
        <Interior />
      </Suspense>
    </motion.div>
  );
}