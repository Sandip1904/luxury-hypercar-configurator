// src/components/Lighting/index.jsx
import React, { useRef, useEffect, useMemo } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import useCarStore from '../../Store/useCarStore';

export default function Lighting() {
  const { scene } = useThree();
  const headlightsOn = useCarStore((s) => s.headlightsOn);
  const drlOn = useCarStore((s) => s.drlOn);
  const spotLightRef = useRef(null);
  const spotLightRef2 = useRef(null);

  useEffect(() => {
    if (spotLightRef.current) {
      spotLightRef.current.intensity = headlightsOn ? 8 : 0;
    }
    if (spotLightRef2.current) {
      spotLightRef2.current.intensity = headlightsOn ? 8 : 0;
    }
  }, [headlightsOn]);

  const drlMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#ffffff',
        emissive: '#ffffff',
        emissiveIntensity: drlOn ? 2 : 0,
        roughness: 0.05,
      }),
    [drlOn]
  );

  return (
    <>
      {/* Key Light */}
      <spotLight
        position={[8, 10, 5]}
        angle={0.5}
        penumbra={0.5}
        intensity={4}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-bias={-0.0001}
        shadow-normalBias={0.02}
      />

      {/* Fill Light */}
      <spotLight
        position={[-5, 4, -3]}
        angle={0.6}
        penumbra={0.7}
        intensity={2}
        color="#8899cc"
      />

      {/* Rim Light */}
      <spotLight
        position={[0, 6, -6]}
        angle={0.4}
        penumbra={0.6}
        intensity={3}
        color="#ffccaa"
      />

      {/* Headlight Beams */}
      <spotLight
        ref={spotLightRef}
        position={[0.55, 0.8, -2.35]}
        angle={0.3}
        penumbra={0.3}
        intensity={0}
        color="#ffffff"
        distance={15}
        castShadow
        target-position={[0.55, 0, -10]}
      />
      <spotLight
        ref={spotLightRef2}
        position={[-0.55, 0.8, -2.35]}
        angle={0.3}
        penumbra={0.3}
        intensity={0}
        color="#ffffff"
        distance={15}
        castShadow
        target-position={[-0.55, 0, -10]}
      />

      {/* Ambient Light */}
      <ambientLight intensity={0.4} color="#334455" />

      {/* Hemisphere Light for sky/ground */}
      <hemisphereLight
        args={['#8899cc', '#332211', 0.3]}
      />
    </>
  );
}