// src/components/CarViewer/Trunk.jsx
import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import useCarStore from '../../Store/useCarStore';

export default function Trunk() {
  const trunkRef = useRef(null);
  const trunkOpen = useCarStore((s) => s.trunkOpen);

  useEffect(() => {
    if (!trunkRef.current) return;
    const targetRotation = trunkOpen ? Math.PI * 0.35 : 0;
    gsap.to(trunkRef.current.rotation, {
      x: targetRotation,
      duration: 1,
      ease: 'power3.inOut',
    });
  }, [trunkOpen]);

  return (
    <group ref={trunkRef} position={[0, 1.05, 2.0]}>
      <group position={[0, 0, -0.5]}>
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
          <boxGeometry args={[1.6, 0.06, 1]} />
        </mesh>
      </group>
    </group>
  );
}