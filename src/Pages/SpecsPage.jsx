// src/Pages/SpecsPage.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FiZap, FiTool, FiShield, FiCpu, FiDatabase, FiWind } from 'react-icons/fi';

const specCategories = [
  {
    title: 'Powertrain',
    icon: FiZap,
    specs: [
      { label: 'Engine', value: '8.0L Quad-Turbo W16 Hybrid' },
      { label: 'Horsepower', value: '1,578 HP @ 7,100 RPM' },
      { label: 'Torque', value: '1,600 Nm @ 2,000-6,000 RPM' },
      { label: 'Electric Motors', value: '3 (Front & Rear)' },
      { label: 'Battery', value: '25 kWh Lithium-Ion' },
      { label: 'Transmission', value: '8-Speed Dual-Clutch' },
    ],
  },
  {
    title: 'Performance',
    icon: FiWind,
    specs: [
      { label: '0-100 km/h', value: '1.9 seconds' },
      { label: '0-200 km/h', value: '5.3 seconds' },
      { label: '0-300 km/h', value: '12.1 seconds' },
      { label: 'Top Speed', value: '412 km/h' },
      { label: 'Quarter Mile', value: '8.6 seconds' },
      { label: 'Braking 100-0', value: '28 meters' },
    ],
  },
  {
    title: 'Chassis',
    icon: FiTool,
    specs: [
      { label: 'Body', value: 'Full Carbon Fiber Monocoque' },
      { label: 'Weight', value: '1,250 kg (Dry)' },
      { label: 'Suspension', value: 'Active Pushrod' },
      { label: 'Brakes', value: 'Carbon-Ceramic 420mm' },
      { label: 'Wheels', value: '21" Front / 22" Rear Forged' },
      { label: 'Tires', value: 'Michelin Pilot Sport Cup 2 R' },
    ],
  },
  {
    title: 'Technology',
    icon: FiCpu,
    specs: [
      { label: 'Display', value: '15" Curved OLED' },
      { label: 'Audio', value: 'Bespoke 16-Speaker System' },
      { label: 'Driver Assist', value: 'Level 2+ ADAS' },
      { label: 'Connectivity', value: '5G + WiFi 6' },
      { label: 'Telemetry', value: 'Full Track Data Logging' },
      { label: 'Updates', value: 'OTA Software Updates' },
    ],
  },
];

export default function SpecsPage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        minHeight: '100vh',
        paddingTop: '6rem',
        background: '#050505',
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <p style={{ fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.2em', color: '#c9a84c', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
            Technical Excellence
          </p>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, color: '#f5f5f5' }}>
            Specifications
          </h1>
        </motion.div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {specCategories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                style={{
                  background: 'rgba(20,20,20,0.6)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 20,
                  padding: '1.5rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(201,168,76,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={18} color="#c9a84c" />
                  </div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#f5f5f5', letterSpacing: '0.04em' }}>
                    {cat.title}
                  </h3>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {cat.specs.map((spec) => (
                    <div key={spec.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '0.5rem', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                      <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.03em' }}>
                        {spec.label}
                      </span>
                      <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#f5f5f5', letterSpacing: '0.03em', textAlign: 'right' }}>
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.main>
  );
}