// src/components/Controls/index.jsx
import React, { useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  FiSun,
  FiMaximize,
  FiMinimize,
  FiCamera,
  FiPlay,
  FiPause,
  FiGrid,
  FiChevronUp,
  FiChevronDown,
} from 'react-icons/fi';
import { BsDoorOpen, BsDoorClosed } from 'react-icons/bs';
import { GiCarDoor, GiHood, GiCarTrunk } from 'react-icons/gi';
import useCarStore from '../../Store/useCarStore';
import useAnimationStore from '../../Store/useAnimationStore';
import useSound from '../../Hooks/useSound';

const cameraViews = [
  { id: 'front-three-quarter', label: 'Front 3/4', icon: FiCamera },
  { id: 'rear-three-quarter', label: 'Rear 3/4', icon: FiCamera },
  { id: 'front', label: 'Front', icon: FiMaximize },
  { id: 'rear', label: 'Rear', icon: FiMaximize },
  { id: 'top', label: 'Top', icon: FiChevronUp },
  { id: 'side', label: 'Side', icon: FiGrid },
  { id: 'interior', label: 'Interior', icon: GiCarDoor },
  { id: 'engine', label: 'Engine', icon: GiHood },
  { id: 'wheel', label: 'Wheel', icon: FiMinimize },
  { id: 'dashboard', label: 'Dash', icon: FiGrid },
];

export default function Controls() {
  const {
    cameraView,
    cameraAutoRotate,
    headlightsOn,
    drlOn,
    driverDoorOpen,
    passengerDoorOpen,
    hoodOpen,
    trunkOpen,
    setCameraView,
    setCameraAutoRotate,
    toggleHeadlights,
    toggleDRL,
    toggleDriverDoor,
    togglePassengerDoor,
    openBothDoors,
    closeAllDoors,
    toggleHood,
    toggleTrunk,
  } = useCarStore();

  const { engineRunning, startEngine, stopEngine } = useAnimationStore();
  const { playClick, playDoorSound } = useSound();

  const handleDoorToggle = useCallback(
    (action) => {
      playDoorSound();
      playClick();
      action();
    },
    [playClick, playDoorSound]
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.4, duration: 0.6 }}
      style={{
        position: 'fixed',
        top: '50%',
        left: '1.5rem',
        transform: 'translateY(-50%)',
        zIndex: 30,
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
      }}
    >
      {/* Camera View Buttons */}
      <div
        style={{
          background: 'rgba(15,15,15,0.75)',
          backdropFilter: 'blur(20px)',
          borderRadius: 16,
          border: '1px solid rgba(255,255,255,0.08)',
          padding: '0.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.2rem',
        }}
      >
        {cameraViews.map((view) => {
          const Icon = view.icon;
          return (
            <motion.button
              key={view.id}
              onClick={() => {
                playClick();
                setCameraView(view.id);
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 38,
                height: 38,
                borderRadius: 10,
                background: cameraView === view.id ? 'rgba(201,168,76,0.2)' : 'transparent',
                border: cameraView === view.id ? '1px solid rgba(201,168,76,0.3)' : '1px solid transparent',
                color: cameraView === view.id ? '#c9a84c' : 'rgba(255,255,255,0.5)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              title={view.label}
              aria-label={`View: ${view.label}`}
              aria-pressed={cameraView === view.id}
            >
              <Icon size={16} />
            </motion.button>
          );
        })}
        <div style={{ width: '100%', height: 1, background: 'rgba(255,255,255,0.06)', margin: '0.25rem 0' }} />
        <motion.button
          onClick={() => {
            playClick();
            setCameraAutoRotate(!cameraAutoRotate);
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 38,
            height: 38,
            borderRadius: 10,
            background: cameraAutoRotate ? 'rgba(201,168,76,0.2)' : 'transparent',
            border: cameraAutoRotate ? '1px solid rgba(201,168,76,0.3)' : '1px solid transparent',
            color: cameraAutoRotate ? '#c9a84c' : 'rgba(255,255,255,0.4)',
            cursor: 'pointer',
          }}
          title="Auto Rotate"
          aria-label={cameraAutoRotate ? 'Stop auto rotate' : 'Start auto rotate'}
        >
          {cameraAutoRotate ? <FiPause size={14} /> : <FiPlay size={14} />}
        </motion.button>
      </div>

      {/* Door Controls */}
      <div
        style={{
          background: 'rgba(15,15,15,0.75)',
          backdropFilter: 'blur(20px)',
          borderRadius: 16,
          border: '1px solid rgba(255,255,255,0.08)',
          padding: '0.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.2rem',
        }}
      >
        <motion.button
          onClick={() => handleDoorToggle(toggleDriverDoor)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 38,
            height: 38,
            borderRadius: 10,
            background: driverDoorOpen ? 'rgba(201,168,76,0.2)' : 'transparent',
            color: driverDoorOpen ? '#c9a84c' : 'rgba(255,255,255,0.5)',
            cursor: 'pointer',
            border: '1px solid transparent',
          }}
          title="Driver Door"
          aria-label={driverDoorOpen ? 'Close driver door' : 'Open driver door'}
        >
          {driverDoorOpen ? <BsDoorOpen size={16} /> : <BsDoorClosed size={16} />}
        </motion.button>
        <motion.button
          onClick={() => handleDoorToggle(togglePassengerDoor)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 38,
            height: 38,
            borderRadius: 10,
            background: passengerDoorOpen ? 'rgba(201,168,76,0.2)' : 'transparent',
            color: passengerDoorOpen ? '#c9a84c' : 'rgba(255,255,255,0.5)',
            cursor: 'pointer',
            border: '1px solid transparent',
          }}
          title="Passenger Door"
          aria-label={passengerDoorOpen ? 'Close passenger door' : 'Open passenger door'}
        >
          {passengerDoorOpen ? <BsDoorOpen size={16} /> : <BsDoorClosed size={16} />}
        </motion.button>
        <motion.button
          onClick={() => handleDoorToggle(driverDoorOpen && passengerDoorOpen ? closeAllDoors : openBothDoors)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 38,
            height: 38,
            borderRadius: 10,
            background: 'transparent',
            color: 'rgba(255,255,255,0.4)',
            cursor: 'pointer',
            border: '1px solid transparent',
            fontSize: '0.6rem',
            fontWeight: 700,
          }}
          title="Both Doors"
          aria-label={driverDoorOpen && passengerDoorOpen ? 'Close all doors' : 'Open all doors'}
        >
          ALL
        </motion.button>
        <div style={{ width: '100%', height: 1, background: 'rgba(255,255,255,0.06)', margin: '0.25rem 0' }} />
        <motion.button
          onClick={() => handleDoorToggle(toggleHood)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 38,
            height: 38,
            borderRadius: 10,
            background: hoodOpen ? 'rgba(201,168,76,0.2)' : 'transparent',
            color: hoodOpen ? '#c9a84c' : 'rgba(255,255,255,0.5)',
            cursor: 'pointer',
            border: '1px solid transparent',
          }}
          title="Hood"
          aria-label={hoodOpen ? 'Close hood' : 'Open hood'}
        >
          <GiHood size={16} />
        </motion.button>
        <motion.button
          onClick={() => handleDoorToggle(toggleTrunk)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 38,
            height: 38,
            borderRadius: 10,
            background: trunkOpen ? 'rgba(201,168,76,0.2)' : 'transparent',
            color: trunkOpen ? '#c9a84c' : 'rgba(255,255,255,0.5)',
            cursor: 'pointer',
            border: '1px solid transparent',
          }}
          title="Trunk"
          aria-label={trunkOpen ? 'Close trunk' : 'Open trunk'}
        >
          <GiCarTrunk size={16} />
        </motion.button>
      </div>

      {/* Lighting Controls */}
      <div
        style={{
          background: 'rgba(15,15,15,0.75)',
          backdropFilter: 'blur(20px)',
          borderRadius: 16,
          border: '1px solid rgba(255,255,255,0.08)',
          padding: '0.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.2rem',
        }}
      >
        <motion.button
          onClick={() => {
            playClick();
            toggleHeadlights();
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 38,
            height: 38,
            borderRadius: 10,
            background: headlightsOn ? 'rgba(255,255,200,0.15)' : 'transparent',
            color: headlightsOn ? '#ffdd88' : 'rgba(255,255,255,0.4)',
            cursor: 'pointer',
            border: '1px solid transparent',
          }}
          title="Headlights"
          aria-label={headlightsOn ? 'Turn off headlights' : 'Turn on headlights'}
        >
          <FiSun size={16} />
        </motion.button>
        <motion.button
          onClick={() => {
            playClick();
            toggleDRL();
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 38,
            height: 38,
            borderRadius: 10,
            background: drlOn ? 'rgba(255,255,255,0.1)' : 'transparent',
            color: drlOn ? '#ffffff' : 'rgba(255,255,255,0.3)',
            cursor: 'pointer',
            border: '1px solid transparent',
            fontSize: '0.5rem',
            fontWeight: 700,
          }}
          title="Daytime Running Lights"
          aria-label={drlOn ? 'Turn off DRL' : 'Turn on DRL'}
        >
          DRL
        </motion.button>
      </div>

      {/* Engine Control */}
      <div
        style={{
          background: 'rgba(15,15,15,0.75)',
          backdropFilter: 'blur(20px)',
          borderRadius: 16,
          border: '1px solid rgba(255,255,255,0.08)',
          padding: '0.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.2rem',
        }}
      >
        <motion.button
          onClick={() => {
            playClick();
            engineRunning ? stopEngine() : startEngine();
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 38,
            height: 38,
            borderRadius: '50%',
            background: engineRunning
              ? 'rgba(255,40,0,0.2)'
              : 'rgba(0,200,80,0.15)',
            border: engineRunning
              ? '1px solid rgba(255,40,0,0.4)'
              : '1px solid rgba(0,200,80,0.3)',
            color: engineRunning ? '#ff2800' : '#00cc44',
            cursor: 'pointer',
          }}
          title={engineRunning ? 'Stop Engine' : 'Start Engine'}
          aria-label={engineRunning ? 'Stop engine' : 'Start engine'}
        >
          {engineRunning ? <FiPause size={16} /> : <FiPlay size={16} />}
        </motion.button>
      </div>
    </motion.div>
  );
}