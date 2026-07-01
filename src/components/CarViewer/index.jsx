// src/components/CarViewer/index.jsx
import React, { Suspense, useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  Environment,
  OrbitControls,
  PerspectiveCamera,
  ContactShadows,
  useGLTF,
  MeshReflectorMaterial,
  Float,
  BakeShadows,
  AccumulativeShadows,
  RandomizedLight,
  SoftShadows,
  Html,
} from '@react-three/drei';
import * as THREE from 'three';
import useCarStore from '../../Store/useCarStore';
import useAnimationStore from '../../Store/useAnimationStore';
import CarModel from './CarModel';
import Lighting from '../Lighting';
import Environment360 from '../Environment';

function CameraController() {
  const cameraView = useCarStore((s) => s.cameraView);
  const autoRotate = useCarStore((s) => s.cameraAutoRotate);
  const zoom = useCarStore((s) => s.cameraZoom);
  const controlsRef = useRef(null);
  const { camera } = useThree();

  const presetViews = useMemo(
    () => ({
      'front-three-quarter': { position: [5, 2.5, 6], target: [0, 1.2, 0] },
      'rear-three-quarter': { position: [-5, 2.5, -6], target: [0, 1, 0] },
      front: { position: [0, 1.5, 8], target: [0, 1, 0] },
      rear: { position: [0, 2, -8], target: [0, 1, 0] },
      top: { position: [0, 10, 0.5], target: [0, 0.5, 0] },
      side: { position: [8, 1.5, 0], target: [0, 1, 0] },
      interior: { position: [0, 1.2, 0.3], target: [0, 1.2, 2] },
      engine: { position: [0, 2, -3], target: [0, 1.5, -1.5] },
      wheel: { position: [3, 0.8, 2], target: [1.5, 0.6, 1.5] },
      door: { position: [3, 1.5, 1], target: [1.5, 1.3, 0.5] },
      dashboard: { position: [0.5, 1.3, 0.5], target: [0, 1.3, 2.5] },
    }),
    []
  );

  useEffect(() => {
    if (!controlsRef.current) return;
    const view = presetViews[cameraView] || presetViews['front-three-quarter'];
    const controls = controlsRef.current;
    controls.target.set(...view.target);
    camera.position.set(...view.position);
    controls.update();
  }, [cameraView, camera, presetViews]);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
      controlsRef.current.autoRotateSpeed = 1.5;
    }
  }, [autoRotate]);

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.08}
      minDistance={2}
      maxDistance={15}
      maxPolarAngle={Math.PI * 0.7}
      minPolarAngle={0.2}
      target={[0, 1, 0]}
      autoRotate={autoRotate}
      autoRotateSpeed={1.5}
    />
  );
}

function Floor() {
  return (
    <group position={[0, -0.02, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <shadowMaterial transparent opacity={0.4} />
      </mesh>
      <AccumulativeShadows
        temporal
        frames={60}
        alphaTest={0.85}
        scale={15}
        position={[0, -0.005, 0]}
        color="#000000"
        opacity={0.6}
      >
        <RandomizedLight amount={8} radius={6} ambient={0.5} position={[5, 8, 3]} bias={0.001} />
      </AccumulativeShadows>
    </group>
  );
}

export default function CarViewer() {
  const loading = useCarStore((s) => s.loading);

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
          outputColorSpace: THREE.SRGBColorSpace,
          alpha: false,
        }}
        camera={{ position: [5, 2.5, 6], fov: 40, near: 0.1, far: 100 }}
        style={{ background: 'radial-gradient(ellipse at center, #1a1a1a 0%, #0a0a0a 60%, #050505 100%)' }}
      >
        <Suspense
          fallback={
            <Html center>
              <div style={{ color: '#c9a84c', fontSize: '1rem', letterSpacing: '0.1em' }}>Loading Model...</div>
            </Html>
          }
        >
          <CameraController />
          <Lighting />
          <Environment360 />
          <CarModel />
          <Floor />
          <SoftShadows size={10} samples={20} focus={0.5} />
        </Suspense>
      </Canvas>
      {loading && (
        <div
          style={{
            position: 'absolute',
            bottom: '2rem',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 10,
            padding: '0.6rem 1.5rem',
            background: 'rgba(0,0,0,0.7)',
            backdropFilter: 'blur(10px)',
            borderRadius: 30,
            color: '#c9a84c',
            fontSize: '0.75rem',
            letterSpacing: '0.1em',
          }}
        >
          Updating...
        </div>
      )}
    </div>
  );
}