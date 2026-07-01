// src/components/CarViewer/Brakes.jsx
import React, { useMemo } from 'react';
import * as THREE from 'three';
import useCarStore from '../../Store/useCarStore';

function BrakeAssembly({ position }) {
  const caliperColor = useCarStore((s) => s.caliperColor);

  const discMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#3a3a3a',
        roughness: 0.3,
        metalness: 0.9,
      }),
    []
  );

  const caliperMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(caliperColor),
        roughness: 0.2,
        metalness: 0.5,
        emissive: new THREE.Color(caliperColor),
        emissiveIntensity: 0.15,
      }),
    [caliperColor]
  );

  return (
    <group position={position}>
      {/* Brake Disc */}
      <mesh material={discMaterial} castShadow rotation={[0, Math.PI / 2, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.04, 48]} />
      </mesh>

      {/* Disc Holes Pattern */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        return (
          <mesh
            key={angle}
            position={[Math.cos(rad) * 0.2, Math.sin(rad) * 0.2, 0]}
            material={discMaterial}
          >
            <cylinderGeometry args={[0.015, 0.015, 0.05, 8]} />
          </mesh>
        );
      })}

      {/* Caliper */}
      <mesh position={[0, 0.15, 0]} material={caliperMaterial} castShadow>
        <boxGeometry args={[0.08, 0.14, 0.08]} />
      </mesh>
      <mesh position={[0, 0.22, 0]} material={caliperMaterial}>
        <boxGeometry args={[0.06, 0.04, 0.06]} />
      </mesh>

      {/* Caliper Bolts */}
      <mesh position={[0.03, 0.08, 0.04]} material={new THREE.MeshStandardMaterial({ color: '#d0d0d0', roughness: 0.1, metalness: 0.9 })}>
        <cylinderGeometry args={[0.012, 0.012, 0.02, 8]} />
      </mesh>
      <mesh position={[-0.03, 0.08, 0.04]} material={new THREE.MeshStandardMaterial({ color: '#d0d0d0', roughness: 0.1, metalness: 0.9 })}>
        <cylinderGeometry args={[0.012, 0.012, 0.02, 8]} />
      </mesh>
    </group>
  );
}

export default function Brakes() {
  const brakePositions = [
    [1.05, 0.38, -1.6],
    [-1.05, 0.38, -1.6],
    [1.05, 0.38, 1.6],
    [-1.05, 0.38, 1.6],
  ];

  return (
    <group>
      {brakePositions.map((pos, i) => (
        <BrakeAssembly key={i} position={pos} />
      ))}
    </group>
  );
}