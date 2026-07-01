// src/components/CarViewer/Cockpit.jsx
import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import useCarStore from '../../Store/useCarStore';
import useAnimationStore from '../../Store/useAnimationStore';

export default function Cockpit() {
  const interiorColor = useCarStore((s) => s.interiorColor);
  const stitchingColor = useCarStore((s) => s.stitchingColor);
  const dashboardFinish = useCarStore((s) => s.dashboardFinish);
  const ambientLightColor = useCarStore((s) => s.ambientLightColor);
  const interiorLightsOn = useCarStore((s) => s.interiorLightsOn);
  const engineRunning = useAnimationStore((s) => s.engineRunning);
  const steeringRef = useRef(null);

  const leatherMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(interiorColor),
        roughness: 0.6,
        metalness: 0,
      }),
    [interiorColor]
  );

  const carbonMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: dashboardFinish === 'carbon-fiber' ? '#1a1a1a' : dashboardFinish === 'aluminum' ? '#888' : '#222',
        roughness: dashboardFinish === 'carbon-fiber' ? 0.4 : dashboardFinish === 'aluminum' ? 0.1 : 0.3,
        metalness: dashboardFinish === 'aluminum' ? 0.9 : 0.2,
      }),
    [dashboardFinish]
  );

  const alcantaraMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(interiorColor).multiplyScalar(0.8),
        roughness: 0.85,
        metalness: 0,
      }),
    [interiorColor]
  );

  const ambientLightMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(ambientLightColor),
        emissive: new THREE.Color(ambientLightColor),
        emissiveIntensity: interiorLightsOn ? 1.5 : 0.05,
        roughness: 0.3,
      }),
    [ambientLightColor, interiorLightsOn]
  );

  const stitchMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(stitchingColor),
        roughness: 0.3,
        emissive: new THREE.Color(stitchingColor),
        emissiveIntensity: 0.2,
      }),
    [stitchingColor]
  );

  useFrame((state, delta) => {
    if (steeringRef.current && engineRunning) {
      const vibration = Math.sin(state.clock.elapsedTime * 30) * 0.01;
      steeringRef.current.rotation.z = vibration;
    }
  });

  return (
    <group position={[0, 0.85, -0.2]}>
      {/* Dashboard */}
      <mesh position={[0, 0.2, -1.2]} material={carbonMaterial} castShadow>
        <boxGeometry args={[1.6, 0.15, 0.6]} />
      </mesh>

      {/* Dashboard Top */}
      <mesh position={[0, 0.3, -1]} material={leatherMaterial} castShadow>
        <boxGeometry args={[1.5, 0.05, 0.5]} />
      </mesh>

      {/* Stitching on Dashboard */}
      <mesh position={[0, 0.33, -0.85]} material={stitchMaterial}>
        <boxGeometry args={[1.4, 0.005, 0.02]} />
      </mesh>

      {/* Steering Wheel */}
      <group ref={steeringRef} position={[0, 0.05, -0.9]}>
        <mesh material={new THREE.MeshStandardMaterial({ color: '#1a1a1a', roughness: 0.4, metalness: 0.2 })} castShadow>
          <torusGeometry args={[0.18, 0.025, 16, 32]} />
        </mesh>
        <mesh position={[0, 0, 0]} material={new THREE.MeshStandardMaterial({ color: '#333', roughness: 0.2, metalness: 0.6 })}>
          <cylinderGeometry args={[0.06, 0.08, 0.05, 16]} />
        </mesh>
        {/* Steering Wheel Carbon */}
        <mesh position={[0, -0.03, 0]} material={carbonMaterial}>
          <boxGeometry args={[0.15, 0.04, 0.06]} />
        </mesh>
        {/* Paddle Shifters */}
        <mesh position={[0.15, 0, 0.05]} material={new THREE.MeshStandardMaterial({ color: '#c0c0c0', roughness: 0.1, metalness: 0.9 })}>
          <boxGeometry args={[0.04, 0.02, 0.1]} />
        </mesh>
        <mesh position={[-0.15, 0, 0.05]} material={new THREE.MeshStandardMaterial({ color: '#c0c0c0', roughness: 0.1, metalness: 0.9 })}>
          <boxGeometry args={[0.04, 0.02, 0.1]} />
        </mesh>
      </group>

      {/* Digital Display / Instrument Cluster */}
      <mesh position={[0, 0.25, -1.05]} material={new THREE.MeshStandardMaterial({ color: '#000', roughness: 0.05, emissive: engineRunning ? '#1a3a5c' : '#000', emissiveIntensity: engineRunning ? 0.8 : 0 })}>
        <boxGeometry args={[0.5, 0.2, 0.02]} />
      </mesh>

      {/* Driver Seat */}
      <mesh position={[-0.4, -0.05, -0.5]} material={leatherMaterial} castShadow>
        <boxGeometry args={[0.45, 0.55, 0.5]} />
      </mesh>
      <mesh position={[-0.4, 0.25, -0.5]} material={alcantaraMaterial} castShadow>
        <boxGeometry args={[0.4, 0.15, 0.4]} />
      </mesh>
      {/* Seat Stitching */}
      <mesh position={[-0.4, 0.1, -0.3]} material={stitchMaterial}>
        <boxGeometry args={[0.35, 0.003, 0.02]} />
      </mesh>

      {/* Passenger Seat */}
      <mesh position={[0.4, -0.05, -0.5]} material={leatherMaterial} castShadow>
        <boxGeometry args={[0.45, 0.55, 0.5]} />
      </mesh>
      <mesh position={[0.4, 0.25, -0.5]} material={alcantaraMaterial} castShadow>
        <boxGeometry args={[0.4, 0.15, 0.4]} />
      </mesh>
      <mesh position={[0.4, 0.1, -0.3]} material={stitchMaterial}>
        <boxGeometry args={[0.35, 0.003, 0.02]} />
      </mesh>

      {/* Center Console */}
      <mesh position={[0, -0.15, -0.2]} material={carbonMaterial} castShadow>
        <boxGeometry args={[0.35, 0.1, 1]} />
      </mesh>

      {/* Gear Selector */}
      <mesh position={[0, -0.08, -0.3]} material={new THREE.MeshStandardMaterial({ color: '#c0c0c0', roughness: 0.05, metalness: 0.95 })}>
        <cylinderGeometry args={[0.03, 0.04, 0.08, 16]} />
      </mesh>
      <mesh position={[0, -0.03, -0.3]} material={new THREE.MeshStandardMaterial({ color: '#111', roughness: 0.3 })}>
        <sphereGeometry args={[0.03, 16, 16]} />
      </mesh>

      {/* Drive Mode Selector */}
      <mesh position={[0.1, -0.08, -0.15]} material={new THREE.MeshStandardMaterial({ color: '#c9a84c', roughness: 0.05, metalness: 0.8 })}>
        <cylinderGeometry args={[0.025, 0.025, 0.04, 16]} />
      </mesh>

      {/* Pedals */}
      <mesh position={[-0.25, -0.35, -1.1]} material={new THREE.MeshStandardMaterial({ color: '#888', roughness: 0.1, metalness: 0.9 })}>
        <boxGeometry args={[0.06, 0.01, 0.08]} />
      </mesh>
      <mesh position={[-0.15, -0.35, -1.1]} material={new THREE.MeshStandardMaterial({ color: '#888', roughness: 0.1, metalness: 0.9 })}>
        <boxGeometry args={[0.06, 0.01, 0.08]} />
      </mesh>
      <mesh position={[-0.05, -0.35, -1.1]} material={new THREE.MeshStandardMaterial({ color: '#666', roughness: 0.1, metalness: 0.9 })}>
        <boxGeometry args={[0.08, 0.01, 0.05]} />
      </mesh>

      {/* Ambient Light Strips */}
      <mesh position={[0.7, 0.15, -0.9]} material={ambientLightMaterial}>
        <boxGeometry args={[0.01, 0.02, 0.8]} />
      </mesh>
      <mesh position={[-0.7, 0.15, -0.9]} material={ambientLightMaterial}>
        <boxGeometry args={[0.01, 0.02, 0.8]} />
      </mesh>
      <mesh position={[0, 0.28, -1]} material={ambientLightMaterial}>
        <boxGeometry args={[1.2, 0.01, 0.01]} />
      </mesh>

      {/* Door Sills - Carbon */}
      <mesh position={[0.85, -0.2, -0.7]} material={carbonMaterial}>
        <boxGeometry args={[0.02, 0.03, 0.8]} />
      </mesh>
      <mesh position={[-0.85, -0.2, -0.7]} material={carbonMaterial}>
        <boxGeometry args={[0.02, 0.03, 0.8]} />
      </mesh>

      {/* Seat Belts */}
      <mesh position={[-0.6, 0.2, -0.5]} material={new THREE.MeshStandardMaterial({ color: '#cc0000', roughness: 0.5 })}>
        <boxGeometry args={[0.03, 0.5, 0.01]} />
      </mesh>
      <mesh position={[0.6, 0.2, -0.5]} material={new THREE.MeshStandardMaterial({ color: '#cc0000', roughness: 0.5 })}>
        <boxGeometry args={[0.03, 0.5, 0.01]} />
      </mesh>
    </group>
  );
}