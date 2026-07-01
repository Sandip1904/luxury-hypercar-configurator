// src/components/CarViewer/Doors.jsx
import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import useCarStore from '../../Store/useCarStore';
import useAnimationStore from '../../Store/useAnimationStore';

export default function Doors() {
  const driverDoorRef = useRef(null);
  const passengerDoorRef = useRef(null);
  const driverDoorOpen = useCarStore((s) => s.driverDoorOpen);
  const passengerDoorOpen = useCarStore((s) => s.passengerDoorOpen);
  const setDoorAnimating = useAnimationStore((s) => s.setDoorAnimating);

  useEffect(() => {
    if (!driverDoorRef.current) return;
    setDoorAnimating(true);
    const targetRotation = driverDoorOpen ? Math.PI * 0.35 : 0;
    gsap.to(driverDoorRef.current.rotation, {
      y: targetRotation,
      duration: 1.2,
      ease: 'power3.inOut',
      onComplete: () => setDoorAnimating(false),
    });
  }, [driverDoorOpen, setDoorAnimating]);

  useEffect(() => {
    if (!passengerDoorRef.current) return;
    setDoorAnimating(true);
    const targetRotation = passengerDoorOpen ? -Math.PI * 0.35 : 0;
    gsap.to(passengerDoorRef.current.rotation, {
      y: targetRotation,
      duration: 1.2,
      ease: 'power3.inOut',
      onComplete: () => setDoorAnimating(false),
    });
  }, [passengerDoorOpen, setDoorAnimating]);

  const doorMaterial = new THREE.MeshStandardMaterial({
    color: '#0a0a0a',
    roughness: 0.4,
    metalness: 0.2,
  });

  const innerDoorMaterial = new THREE.MeshStandardMaterial({
    color: '#1a1a1a',
    roughness: 0.5,
    metalness: 0.1,
  });

  return (
    <group>
      {/* Driver Door */}
      <group ref={driverDoorRef} position={[0.88, 0.9, -0.1]}>
        <group position={[0.1, 0, 0]}>
          <mesh material={doorMaterial} castShadow receiveShadow>
            <boxGeometry args={[0.06, 0.7, 1.6]} />
          </mesh>
          {/* Inner Panel */}
          <mesh position={[-0.03, 0, 0]} material={innerDoorMaterial}>
            <boxGeometry args={[0.01, 0.6, 1.4]} />
          </mesh>
          {/* Door Handle */}
          <mesh position={[0.04, 0.1, -0.6]} material={new THREE.MeshStandardMaterial({ color: '#c0c0c0', roughness: 0.1, metalness: 0.9 })}>
            <boxGeometry args={[0.02, 0.04, 0.15]} />
          </mesh>
          {/* Carbon Accent */}
          <mesh position={[0.035, -0.1, 0]} material={new THREE.MeshStandardMaterial({ color: '#1a1a1a', roughness: 0.3, metalness: 0.3 })}>
            <boxGeometry args={[0.01, 0.15, 0.8]} />
          </mesh>
        </group>
      </group>

      {/* Passenger Door */}
      <group ref={passengerDoorRef} position={[-0.88, 0.9, -0.1]}>
        <group position={[-0.1, 0, 0]}>
          <mesh material={doorMaterial} castShadow receiveShadow>
            <boxGeometry args={[0.06, 0.7, 1.6]} />
          </mesh>
          <mesh position={[0.03, 0, 0]} material={innerDoorMaterial}>
            <boxGeometry args={[0.01, 0.6, 1.4]} />
          </mesh>
          <mesh position={[-0.04, 0.1, -0.6]} material={new THREE.MeshStandardMaterial({ color: '#c0c0c0', roughness: 0.1, metalness: 0.9 })}>
            <boxGeometry args={[0.02, 0.04, 0.15]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}