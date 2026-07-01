// src/components/Environment/index.jsx
import React, { useMemo } from 'react';
import { Environment as DreiEnvironment } from '@react-three/drei';
import * as THREE from 'three';

export default function Environment360() {
  const environmentMap = useMemo(() => {
    const pmremGenerator = new THREE.PMREMGenerator(new THREE.WebGLRenderer({ alpha: true }));
    pmremGenerator.compileEquirectangularShader();

    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    const gradient = ctx.createLinearGradient(0, 0, 0, 256);
    gradient.addColorStop(0, '#1a2a3a');
    gradient.addColorStop(0.3, '#2a3a4a');
    gradient.addColorStop(0.5, '#3a4a5a');
    gradient.addColorStop(0.7, '#2a3a4a');
    gradient.addColorStop(1, '#1a1a1a');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 256);

    const texture = new THREE.CanvasTexture(canvas);
    texture.mapping = THREE.EquirectangularReflectionMapping;

    return texture;
  }, []);

  return (
    <>
      <DreiEnvironment
        preset="night"
        background={false}
        environmentIntensity={0.6}
      />
      <mesh rotation={[0, 0, 0]} scale={[50, 50, 50]}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial
          map={environmentMap}
          side={THREE.BackSide}
          transparent
          opacity={0.15}
        />
      </mesh>
    </>
  );
}