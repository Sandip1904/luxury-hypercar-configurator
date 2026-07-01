// src/components/CarViewer/CarBody.jsx
import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function CarBody({ paintColor, paintType, paintFinish, twoToneEnabled, secondaryColor }) {
  const bodyRef = useRef(null);
  const carbonRef = useRef(null);

  const bodyMaterial = useMemo(() => {
    const color = new THREE.Color(paintColor);
    const baseProps = {
      color,
      roughness: paintFinish === 'gloss' ? 0.15 : paintFinish === 'matte' ? 0.65 : 0.25,
      metalness: paintType === 'chrome' ? 1.0 : paintType === 'metallic' ? 0.7 : 0.3,
      envMapIntensity: 1.5,
      clearcoat: paintFinish === 'gloss' ? 1.0 : 0.2,
      clearcoatRoughness: paintFinish === 'gloss' ? 0.05 : 0.4,
    };

    if (paintType === 'pearl') {
      return new THREE.MeshPhysicalMaterial({
        ...baseProps,
        metalness: 0.2,
        clearcoat: 1,
        clearcoatRoughness: 0.03,
        sheen: 0.5,
        sheenRoughness: 0.2,
        sheenColor: new THREE.Color('#ffffff'),
      });
    }
    if (paintType === 'chrome') {
      return new THREE.MeshStandardMaterial({
        color,
        roughness: 0.05,
        metalness: 1,
        envMapIntensity: 2,
      });
    }
    if (paintType === 'candy') {
      return new THREE.MeshPhysicalMaterial({
        color,
        roughness: 0.1,
        metalness: 0.1,
        clearcoat: 1,
        clearcoatRoughness: 0.02,
        transmission: 0.15,
        thickness: 0.5,
        ior: 1.5,
      });
    }
    return new THREE.MeshPhysicalMaterial(baseProps);
  }, [paintColor, paintType, paintFinish]);

  const secondaryMaterial = useMemo(() => {
    if (!twoToneEnabled) return null;
    return new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(secondaryColor),
      roughness: 0.2,
      metalness: 0.6,
      envMapIntensity: 1.3,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
    });
  }, [twoToneEnabled, secondaryColor]);

  const carbonMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1a1a1a',
        roughness: 0.4,
        metalness: 0.3,
      }),
    []
  );

  const glassMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#111111',
        roughness: 0.05,
        metalness: 0,
        transmission: 0.85,
        thickness: 0.5,
        ior: 1.5,
        clearcoat: 0,
        envMapIntensity: 1.8,
      }),
    []
  );

  useFrame((state, delta) => {
    if (bodyRef.current) {
      const t = state.clock.elapsedTime * 0.2;
      bodyRef.current.rotation.y += Math.sin(t) * delta * 0.02;
    }
  });

  return (
    <group ref={bodyRef}>
      {/* Main Body Shell */}
      <mesh position={[0, 0.7, 0]} castShadow receiveShadow material={bodyMaterial}>
        <boxGeometry args={[2, 0.9, 4.8]} />
      </mesh>

      {/* Hood Panel */}
      <mesh position={[0, 1.05, -1.2]} castShadow receiveShadow material={bodyMaterial}>
        <boxGeometry args={[1.8, 0.15, 1.5]} />
      </mesh>

      {/* Roof */}
      <mesh position={[0, 1.35, 0.1]} castShadow material={twoToneEnabled ? secondaryMaterial : bodyMaterial}>
        <boxGeometry args={[1.7, 0.12, 1.8]} />
      </mesh>

      {/* Rear Deck */}
      <mesh position={[0, 1.0, 1.5]} castShadow receiveShadow material={bodyMaterial}>
        <boxGeometry args={[1.8, 0.2, 1.2]} />
      </mesh>

      {/* Front Bumper */}
      <mesh position={[0, 0.5, -2.3]} castShadow receiveShadow material={carbonMaterial}>
        <boxGeometry args={[1.9, 0.4, 0.3]} />
      </mesh>

      {/* Rear Diffuser */}
      <mesh position={[0, 0.4, 2.35]} castShadow material={carbonMaterial}>
        <boxGeometry args={[1.8, 0.25, 0.35]} />
      </mesh>

      {/* Side Skirts */}
      <mesh position={[1.05, 0.35, 0]} castShadow receiveShadow material={carbonMaterial}>
        <boxGeometry args={[0.08, 0.2, 3.5]} />
      </mesh>
      <mesh position={[-1.05, 0.35, 0]} castShadow receiveShadow material={carbonMaterial}>
        <boxGeometry args={[0.08, 0.2, 3.5]} />
      </mesh>

      {/* Front Splitter */}
      <mesh position={[0, 0.2, -2.4]} castShadow material={carbonMaterial}>
        <boxGeometry args={[2, 0.06, 0.5]} />
      </mesh>

      {/* Rear Wing / Spoiler */}
      <mesh position={[0, 1.3, 2.1]} castShadow material={carbonMaterial}>
        <boxGeometry args={[1.6, 0.06, 0.3]} />
      </mesh>
      <mesh position={[0.8, 1.15, 2.1]} castShadow material={carbonMaterial}>
        <boxGeometry args={[0.05, 0.2, 0.08]} />
      </mesh>
      <mesh position={[-0.8, 1.15, 2.1]} castShadow material={carbonMaterial}>
        <boxGeometry args={[0.05, 0.2, 0.08]} />
      </mesh>

      {/* Glass - Windshield */}
      <mesh position={[0, 1.2, -0.7]} material={glassMaterial}>
        <boxGeometry args={[1.6, 0.5, 0.04]} />
      </mesh>

      {/* Glass - Rear Window */}
      <mesh position={[0, 1.2, 0.8]} material={glassMaterial}>
        <boxGeometry args={[1.5, 0.45, 0.04]} />
      </mesh>

      {/* Glass - Side Windows */}
      <mesh position={[0.85, 1.15, 0.1]} material={glassMaterial}>
        <boxGeometry args={[0.03, 0.35, 1.2]} />
      </mesh>
      <mesh position={[-0.85, 1.15, 0.1]} material={glassMaterial}>
        <boxGeometry args={[0.03, 0.35, 1.2]} />
      </mesh>

      {/* Headlights */}
      <mesh position={[0.55, 0.8, -2.35]} material={new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.5, roughness: 0.1, metalness: 0.1 })}>
        <boxGeometry args={[0.4, 0.2, 0.05]} />
      </mesh>
      <mesh position={[-0.55, 0.8, -2.35]} material={new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.5, roughness: 0.1, metalness: 0.1 })}>
        <boxGeometry args={[0.4, 0.2, 0.05]} />
      </mesh>

      {/* Tail Lights */}
      <mesh position={[0.55, 0.85, 2.38]} material={new THREE.MeshStandardMaterial({ color: '#ff0000', emissive: '#ff0000', emissiveIntensity: 0.6, roughness: 0.1 })}>
        <boxGeometry args={[0.35, 0.15, 0.04]} />
      </mesh>
      <mesh position={[-0.55, 0.85, 2.38]} material={new THREE.MeshStandardMaterial({ color: '#ff0000', emissive: '#ff0000', emissiveIntensity: 0.6, roughness: 0.1 })}>
        <boxGeometry args={[0.35, 0.15, 0.04]} />
      </mesh>

      {/* DRL Strips */}
      <mesh position={[0.55, 0.65, -2.36]} material={new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 1.5, roughness: 0.05 })}>
        <boxGeometry args={[0.45, 0.04, 0.03]} />
      </mesh>
      <mesh position={[-0.55, 0.65, -2.36]} material={new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 1.5, roughness: 0.05 })}>
        <boxGeometry args={[0.45, 0.04, 0.03]} />
      </mesh>

      {/* Forged Carbon Accents */}
      <mesh position={[0, 0.55, -0.1]} material={carbonMaterial}>
        <boxGeometry args={[0.5, 0.3, 0.04]} />
      </mesh>

      {/* Chrome Trim */}
      <mesh position={[0, 1.4, 0.1]} material={new THREE.MeshStandardMaterial({ color: '#c0c0c0', roughness: 0.2, metalness: 0.9 })}>
        <boxGeometry args={[1.65, 0.02, 0.04]} />
      </mesh>
    </group>
  );
}