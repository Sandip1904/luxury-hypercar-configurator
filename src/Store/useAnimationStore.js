// src/Store/useAnimationStore.js
import { create } from 'zustand';

const useAnimationStore = create((set, get) => ({
  engineRunning: false,
  engineRevving: false,
  engineRPM: 0,
  turboSpooling: false,
  spoilerDeployed: false,
  suspensionActive: false,
  wheelSpinning: false,
  doorAnimating: false,
  cameraTransitioning: false,
  loadingComplete: false,
  heroAnimationComplete: false,
  scrollProgress: 0,

  startEngine: () => set({ engineRunning: true, engineRPM: 800 }),
  stopEngine: () => set({ engineRunning: false, engineRPM: 0, engineRevving: false }),
  revEngine: (rpm) => set({ engineRevving: true, engineRPM: rpm }),
  idleEngine: () => set({ engineRevving: false, engineRPM: 800 }),
  setTurboSpooling: (spooling) => set({ turboSpooling: spooling }),
  deploySpoiler: () => set({ spoilerDeployed: true }),
  retractSpoiler: () => set({ spoilerDeployed: false }),
  toggleSpoiler: () => set((s) => ({ spoilerDeployed: !s.spoilerDeployed })),
  activateSuspension: () => set({ suspensionActive: true }),
  deactivateSuspension: () => set({ suspensionActive: false }),
  setWheelSpinning: (spinning) => set({ wheelSpinning: spinning }),
  setDoorAnimating: (animating) => set({ doorAnimating: animating }),
  setCameraTransitioning: (transitioning) => set({ cameraTransitioning: transitioning }),
  setLoadingComplete: (complete) => set({ loadingComplete: complete }),
  setHeroAnimationComplete: (complete) => set({ heroAnimationComplete: complete }),
  setScrollProgress: (progress) => set({ scrollProgress: progress }),
}));

export default useAnimationStore;