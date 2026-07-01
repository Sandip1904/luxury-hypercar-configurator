// src/components/CarViewer/Wheels.jsx
import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import useCarStore from '../../Store/useCarStore';
import useAnimationStore from '../../Store/useAnimationStore';

function Wheel({ position, wheelColor }) {
  const wheelRef = useRef(null);
  const wheelSpinning = useAnimationStore((s) => s.wheelSpinning);
  const engineRPM = useAnimationStore((s) => s.engineRPM);

  const wheelMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(wheelColor),
        roughness: 0.15,
        metalness: 0.9,
      }),
    [wheelColor]
  );

  const tireMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1a1a1a',
        roughness: 0.9,
        metalness: 0,
      }),
    []
  );

  const spokeMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(wheelColor).multiplyScalar(0.7),
        roughness: 0.1,
        metalness: 0.95,
      }),
    [wheelColor]
  );

  useFrame((state, delta) => {
    if (wheelRef.current && wheelSpinning) {
      wheelRef.current.rotation.x += (engineRPM / 1000) * delta * 3;
    }
  });

  return (
    <group ref={wheelRef} position={position}>
      {/* Tire */}
      <mesh material={tireMaterial} castShadow receiveShadow>
        <torusGeometry args={[0.38, 0.13, 16, 32]} />
      </mesh>

      {/* Rim Outer */}
      <mesh material={wheelMaterial} castShadow>
        <torusGeometry args={[0.36, 0.06, 16, 32]} />
      </mesh>

      {/* Rim Inner Hub */}
      <mesh material={wheelMaterial} castShadow>
        <cylinderGeometry args={[0.14, 0.14, 0.08, 32]} />
      </mesh>

      {/* Spokes */}
      {[0, 72, 144, 216, 288].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        return (
          <mesh
            key={angle}
            position={[Math.cos(rad) * 0.24, Math.sin(rad) * 0.24, 0]}
            rotation={[0, 0, rad]}
            material={spokeMaterial}
            castShadow
          >
            <boxGeometry args={[0.18, 0.03, 0.04]} />
          </mesh>
        );
      })}

      {/* Center Cap */}
      <mesh material={new THREE.MeshStandardMaterial({ color: '#c9a84c', roughness: 0.05, metalness: 0.8, emissive: '#c9a84c', emissiveIntensity: 0.2 })}>
        <cylinderGeometry args={[0.06, 0.06, 0.03, 16]} />
      </mesh>

      {/* Tire Branding Ring */}
      <mesh material={new THREE.MeshStandardMaterial({ color: '#2a2a2a', roughness: 0.6 })}>
        <torusGeometry args={[0.4, 0.01, 8, 64]} />
      </mesh>
    </group>
  );
}

export default function Wheels() {
  const wheelColor = useCarStore((s) => s.wheelColor);
  const wheelPositions = [
    [1.05, 0.38, -1.6],
    [-1.05, 0.38, -1.6],
    [1.05, 0.38, 1.6],
    [-1.05, 0.38, 1.6],
  ];

  return (
    <group>
      {wheelPositions.map((pos, i) => (
        <Wheel key={i} position={pos} wheelColor={wheelColor} />
      ))}
    </group>
  );
}