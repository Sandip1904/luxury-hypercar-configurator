// src/App.jsx
import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import ErrorBoundary from './components/Utilities/ErrorBoundary';

const HomePage = lazy(() => import('./Pages/HomePage'));
const ConfiguratorPage = lazy(() => import('./Pages/ConfiguratorPage'));
const GalleryPage = lazy(() => import('./Pages/GalleryPage'));
const SpecsPage = lazy(() => import('./Pages/SpecsPage'));

export default function App() {
  return (
    <ErrorBoundary>
      <div className="app-root">
        <Navbar />
        <AnimatePresence mode="wait">
          <Suspense fallback={<LoadingScreen />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/configurator" element={<ConfiguratorPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/specs" element={<SpecsPage />} />
            </Routes>
          </Suspense>
        </AnimatePresence>
        <Footer />
      </div>
    </ErrorBoundary>
  );
}