// src/components/CarViewer/EngineBay.jsx
import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import useAnimationStore from '../../Store/useAnimationStore';

function Piston({ position, phase }) {
  const pistonRef = useRef(null);
  const engineRunning = useAnimationStore((s) => s.engineRunning);
  const engineRPM = useAnimationStore((s) => s.engineRPM);

  useFrame((state) => {
    if (!pistonRef.current || !engineRunning) return;
    const freq = (engineRPM / 60) * 2;
    const offset = Math.sin(state.clock.elapsedTime * freq * Math.PI * 2 + phase) * 0.06;
    pistonRef.current.position.y = offset;
  });

  return (
    <group ref={pistonRef} position={position}>
      <mesh material={new THREE.MeshStandardMaterial({ color: '#d0d0d0', roughness: 0.1, metalness: 0.9 })} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.1, 16]} />
      </mesh>
      <mesh position={[0, 0.07, 0]} material={new THREE.MeshStandardMaterial({ color: '#333', roughness: 0.2, metalness: 0.8 })}>
        <cylinderGeometry args={[0.055, 0.045, 0.03, 16]} />
      </mesh>
    </group>
  );
}

function Turbocharger({ position }) {
  const turboRef = useRef(null);
  const turboSpooling = useAnimationStore((s) => s.turboSpooling);
  const engineRPM = useAnimationStore((s) => s.engineRPM);

  useFrame((state, delta) => {
    if (!turboRef.current) return;
    const speed = turboSpooling ? (engineRPM / 1000) * 8 : 0.5;
    turboRef.current.children[0].rotation.z += speed * delta * 5;
  });

  return (
    <group ref={turboRef} position={position}>
      <mesh material={new THREE.MeshStandardMaterial({ color: '#555', roughness: 0.2, metalness: 0.9 })} castShadow>
        <cylinderGeometry args={[0.06, 0.06, 0.08, 16]} />
      </mesh>
      <mesh position={[0, 0, 0.06]} material={new THREE.MeshStandardMaterial({ color: '#777', roughness: 0.15, metalness: 0.9 })}>
        <cylinderGeometry args={[0.07, 0.07, 0.04, 16]} />
      </mesh>
      <mesh position={[0.08, 0, 0]} material={new THREE.MeshStandardMaterial({ color: '#444', roughness: 0.3 })}>
        <boxGeometry args={[0.06, 0.04, 0.04]} />
      </mesh>
    </group>
  );
}

function Crankshaft() {
  const crankRef = useRef(null);
  const engineRunning = useAnimationStore((s) => s.engineRunning);
  const engineRPM = useAnimationStore((s) => s.engineRPM);

  useFrame((state, delta) => {
    if (!crankRef.current || !engineRunning) return;
    crankRef.current.rotation.z += (engineRPM / 60) * delta * Math.PI * 2;
  });

  return (
    <group ref={crankRef} position={[0, -0.2, 0]}>
      <mesh material={new THREE.MeshStandardMaterial({ color: '#888', roughness: 0.05, metalness: 0.95 })} castShadow>
        <cylinderGeometry args={[0.04, 0.04, 0.8, 16]} />
      </mesh>
      {[-0.3, -0.15, 0, 0.15, 0.3].map((offset, i) => (
        <mesh key={i} position={[0, offset * 0.3, 0]} material={new THREE.MeshStandardMaterial({ color: '#666', roughness: 0.1, metalness: 0.9 })}>
          <boxGeometry args={[0.06, 0.03, 0.06]} />
        </mesh>
      ))}
    </group>
  );
}

export default function EngineBay() {
  const engineRunning = useAnimationStore((s) => s.engineRunning);

  const engineGlowMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#ff4500',
        emissive: '#ff4500',
        emissiveIntensity: engineRunning ? 0.8 : 0.1,
        roughness: 0.3,
        metalness: 0.5,
      }),
    [engineRunning]
  );

  return (
    <group position={[0, 0.55, -1.3]}>
      {/* Engine Block */}
      <mesh material={new THREE.MeshStandardMaterial({ color: '#2a2a2a', roughness: 0.3, metalness: 0.8 })} castShadow>
        <boxGeometry args={[1.2, 0.35, 0.7]} />
      </mesh>

      {/* Valve Covers */}
      <mesh position={[0.3, 0.2, 0]} material={new THREE.MeshStandardMaterial({ color: '#cc0000', roughness: 0.2, metalness: 0.6, emissive: '#330000', emissiveIntensity: engineRunning ? 0.5 : 0 })} castShadow>
        <boxGeometry args={[0.3, 0.08, 0.55]} />
      </mesh>
      <mesh position={[-0.3, 0.2, 0]} material={new THREE.MeshStandardMaterial({ color: '#cc0000', roughness: 0.2, metalness: 0.6, emissive: '#330000', emissiveIntensity: engineRunning ? 0.5 : 0 })} castShadow>
        <boxGeometry args={[0.3, 0.08, 0.55]} />
      </mesh>

      {/* Pistons */}
      {[
        [0.35, 0.2, 0.2],
        [0.15, 0.2, 0.2],
        [-0.15, 0.2, 0.2],
        [-0.35, 0.2, 0.2],
        [0.35, 0.2, -0.2],
        [0.15, 0.2, -0.2],
        [-0.15, 0.2, -0.2],
        [-0.35, 0.2, -0.2],
      ].map((pos, i) => (
        <Piston key={i} position={pos} phase={(i * Math.PI) / 4} />
      ))}

      {/* Crankshaft */}
      <Crankshaft />

      {/* Turbochargers */}
      <Turbocharger position={[0.7, -0.05, 0.3]} />
      <Turbocharger position={[-0.7, -0.05, 0.3]} />

      {/* Exhaust Manifolds */}
      <mesh position={[0.5, -0.15, 0.2]} material={engineGlowMaterial} castShadow>
        <boxGeometry args={[0.3, 0.06, 0.25]} />
      </mesh>
      <mesh position={[-0.5, -0.15, 0.2]} material={engineGlowMaterial} castShadow>
        <boxGeometry args={[0.3, 0.06, 0.25]} />
      </mesh>

      {/* Cooling Fans */}
      <mesh position={[0, -0.05, -0.4]}>
        <boxGeometry args={[0.8, 0.25, 0.04]} />
      </mesh>

      {/* Carbon Engine Cover */}
      <mesh position={[0, 0.28, 0]} material={new THREE.MeshStandardMaterial({ color: '#1a1a1a', roughness: 0.4, metalness: 0.3 })}>
        <boxGeometry args={[1.1, 0.04, 0.6]} />
      </mesh>

      {/* Engine Badge */}
      <mesh position={[0, 0.3, 0.05]} material={new THREE.MeshStandardMaterial({ color: '#c9a84c', roughness: 0.05, metalness: 0.8, emissive: '#c9a84c', emissiveIntensity: 0.3 })}>
        <boxGeometry args={[0.15, 0.01, 0.08]} />
      </mesh>
    </group>
  );
}