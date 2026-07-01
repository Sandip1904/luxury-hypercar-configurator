// src/components/CarViewer/CarModel.jsx
import React, { useRef, useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import useCarStore from '../../Store/useCarStore';
import useAnimationStore from '../../Store/useAnimationStore';
import CarBody from './CarBody';
import Wheels from './Wheels';
import Brakes from './Brakes';
import Doors from './Doors';
import Hood from './Hood';
import Trunk from './Trunk';
import EngineBay from './EngineBay';
import Cockpit from './Cockpit';

export default function CarModel() {
  const groupRef = useRef(null);
  const paintColor = useCarStore((s) => s.paintColor);
  const paintType = useCarStore((s) => s.paintType);
  const paintFinish = useCarStore((s) => s.paintFinish);
  const twoToneEnabled = useCarStore((s) => s.twoToneEnabled);
  const secondaryColor = useCarStore((s) => s.secondaryColor);
  const engineRunning = useAnimationStore((s) => s.engineRunning);
  const engineRPM = useAnimationStore((s) => s.engineRPM);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    if (engineRunning && engineRPM > 800) {
      const vibration = Math.sin(state.clock.elapsedTime * engineRPM * 0.02) * (engineRPM / 15000) * 0.003;
      groupRef.current.position.y = vibration;
    } else if (!engineRunning) {
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, 0, delta * 5);
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]} dispose={null}>
      <CarBody
        paintColor={paintColor}
        paintType={paintType}
        paintFinish={paintFinish}
        twoToneEnabled={twoToneEnabled}
        secondaryColor={secondaryColor}
      />
      <Wheels />
      <Brakes />
      <Doors />
      <Hood />
      <Trunk />
      <EngineBay />
      <Cockpit />
    </group>
  );
}