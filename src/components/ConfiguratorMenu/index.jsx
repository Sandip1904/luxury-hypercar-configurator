// src/components/ConfiguratorMenu/index.jsx
import React, { useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiDroplet,
  FiCircle,
  FiLayout,
  FiSun,
  FiGrid,
  FiSliders,
  FiX,
  FiChevronRight,
} from 'react-icons/fi';
import useCarStore from '../../Store/useCarStore';
import useSound from '../../Hooks/useSound';
import useResponsive from '../../Hooks/useResponsive';

const menuSections = [
  { id: 'paint', icon: FiDroplet, label: 'Paint' },
  { id: 'wheels', icon: FiCircle, label: 'Wheels' },
  { id: 'interior', icon: FiLayout, label: 'Interior' },
  { id: 'lighting', icon: FiSun, label: 'Lighting' },
  { id: 'doors', icon: FiGrid, label: 'Doors' },
  { id: 'camera', icon: FiSliders, label: 'Camera' },
];

export default function ConfiguratorMenu() {
  const configuratorMenuOpen = useCarStore((s) => s.configuratorMenuOpen);
  const activeConfigSection = useCarStore((s) => s.activeConfigSection);
  const toggleConfiguratorMenu = useCarStore((s) => s.toggleConfiguratorMenu);
  const setActiveConfigSection = useCarStore((s) => s.setActiveConfigSection);
  const sidebarCollapsed = useCarStore((s) => s.sidebarCollapsed);
  const toggleSidebar = useCarStore((s) => s.toggleSidebar);
  const { playClick } = useSound();
  const { isMobile } = useResponsive();

  const handleSectionClick = useCallback(
    (sectionId) => {
      playClick();
      setActiveConfigSection(sectionId);
      if (isMobile) {
        toggleConfiguratorMenu();
      }
    },
    [playClick, setActiveConfigSection, isMobile, toggleConfiguratorMenu]
  );

  return (
    <>
      {/* Floating Toggle Button */}
      <motion.button
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        onClick={() => {
          playClick();
          toggleConfiguratorMenu();
        }}
        style={{
          position: 'fixed',
          top: '50%',
          right: configuratorMenuOpen ? (isMobile ? 0 : 340) : 0,
          transform: 'translateY(-50%)',
          zIndex: 50,
          width: 48,
          height: 80,
          borderRadius: '24px 0 0 24px',
          background: 'rgba(20,20,20,0.8)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRight: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#c9a84c',
          cursor: 'pointer',
          transition: 'right 0.4s cubic-bezier(0.4,0,0.2,1)',
        }}
        aria-label={configuratorMenuOpen ? 'Close configurator menu' : 'Open configurator menu'}
        aria-expanded={configuratorMenuOpen}
      >
        <motion.div
          animate={{ rotate: configuratorMenuOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <FiChevronRight size={20} />
        </motion.div>
      </motion.button>

      {/* Menu Panel */}
      <AnimatePresence>
        {configuratorMenuOpen && (
          <motion.aside
            initial={{ x: 350, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 350, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            style={{
              position: 'fixed',
              top: isMobile ? 'auto' : 80,
              right: 0,
              bottom: isMobile ? 0 : 80,
              width: isMobile ? '100%' : 320,
              maxHeight: isMobile ? '60vh' : 'calc(100vh - 160px)',
              zIndex: 49,
              background: 'rgba(15,15,15,0.85)',
              backdropFilter: 'blur(30px)',
              borderLeft: '1px solid rgba(255,255,255,0.08)',
              borderTop: isMobile ? '1px solid rgba(255,255,255,0.08)' : 'none',
              borderRadius: isMobile ? '20px 20px 0 0' : '20px 0 0 20px',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              boxShadow: '-10px 0 40px rgba(0,0,0,0.5)',
            }}
            role="complementary"
            aria-label="Configuration menu"
          >
            {/* Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1.25rem 1.5rem',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <h3
                style={{
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  color: '#f5f5f5',
                  textTransform: 'uppercase',
                }}
              >
                Configure
              </h3>
              <button
                onClick={() => {
                  playClick();
                  toggleConfiguratorMenu();
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  background: 'rgba(255,255,255,0.05)',
                  color: 'rgba(255,255,255,0.6)',
                  cursor: 'pointer',
                }}
                aria-label="Close menu"
              >
                <FiX size={16} />
              </button>
            </div>

            {/* Section Buttons */}
            <div style={{ padding: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.3rem', overflowY: 'auto', flex: 1 }}>
              {menuSections.map((section) => {
                const Icon = section.icon;
                const isActive = activeConfigSection === section.id;
                return (
                  <motion.button
                    key={section.id}
                    onClick={() => handleSectionClick(section.id)}
                    whileHover={{ scale: 1.02, x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '0.9rem 1rem',
                      borderRadius: 14,
                      background: isActive
                        ? 'linear-gradient(135deg, rgba(201,168,76,0.2), rgba(201,168,76,0.05))'
                        : 'rgba(255,255,255,0.02)',
                      border: isActive
                        ? '1px solid rgba(201,168,76,0.3)'
                        : '1px solid rgba(255,255,255,0.04)',
                      color: isActive ? '#c9a84c' : 'rgba(255,255,255,0.7)',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      textAlign: 'left',
                      width: '100%',
                    }}
                    aria-pressed={isActive}
                    aria-label={`${section.label} configuration`}
                  >
                    <Icon size={18} />
                    <span style={{ fontSize: '0.8rem', fontWeight: 500, letterSpacing: '0.04em' }}>
                      {section.label}
                    </span>
                    {isActive && (
                      <motion.div
                        layoutId="active-indicator"
                        style={{
                          marginLeft: 'auto',
                          width: 6,
                          height: 6,
                          borderRadius: '50%',
                          background: '#c9a84c',
                          boxShadow: '0 0 10px rgba(201,168,76,0.5)',
                        }}
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Footer */}
            <div
              style={{
                padding: '1rem 1.5rem',
                borderTop: '1px solid rgba(255,255,255,0.06)',
                display: 'flex',
                gap: '0.5rem',
              }}
            >
              <button
                onClick={() => {
                  playClick();
                  useCarStore.getState().resetConfig();
                }}
                style={{
                  flex: 1,
                  padding: '0.7rem',
                  borderRadius: 12,
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'rgba(255,255,255,0.6)',
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              >
                Reset
              </button>
              <button
                style={{
                  flex: 2,
                  padding: '0.7rem',
                  borderRadius: 12,
                  background: 'linear-gradient(135deg, #c9a84c, #a68a3a)',
                  border: 'none',
                  color: '#0a0a0a',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              >
                Save Build
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}