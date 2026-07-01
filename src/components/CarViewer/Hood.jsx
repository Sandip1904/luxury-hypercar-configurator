// src/components/CarViewer/Hood.jsx
import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import useCarStore from '../../Store/useCarStore';

export default function Hood() {
  const hoodRef = useRef(null);
  const hoodOpen = useCarStore((s) => s.hoodOpen);

  useEffect(() => {
    if (!hoodRef.current) return;
    const targetRotation = hoodOpen ? -Math.PI * 0.4 : 0;
    gsap.to(hoodRef.current.rotation, {
      x: targetRotation,
      duration: 1,
      ease: 'power3.inOut',
    });
  }, [hoodOpen]);

  return (
    <group ref={hoodRef} position={[0, 1.05, -1.95]}>
      <group position={[0, 0, 0.6]}>
        <mesh
          castShadow
          receiveShadow
          material={
            new THREE.MeshStandardMaterial({
              color: '#0a0a0a',
              roughness: 0.35,
              metalness: 0.25,
            })
          }
        >
          <boxGeometry args={[1.7, 0.06, 1.2]} />
        </mesh>
        {/* Hood Vents */}
        <mesh position={[0.3, 0.04, -0.2]}>
          <boxGeometry args={[0.2, 0.01, 0.4]} />
        </mesh>
        <mesh position={[-0.3, 0.04, -0.2]}>
          <boxGeometry args={[0.2, 0.01, 0.4]} />
        </mesh>
      </group>
    </group>
  );
}