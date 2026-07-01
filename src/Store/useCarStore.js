// src/Store/useCarStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useCarStore = create(
  persist(
    (set, get) => ({
      // Paint Configuration
      paintColor: '#c41e3a',
      paintType: 'metallic',
      paintFinish: 'gloss',
      secondaryColor: '#1a1a1a',
      twoToneEnabled: false,
      customColors: [],

      // Wheel Configuration
      wheelStyle: 'forged-monoblock',
      wheelSize: 21,
      wheelColor: '#2a2a2a',
      caliperColor: '#ff2800',
      brakeDiscStyle: 'carbon-ceramic',

      // Interior Configuration
      interiorColor: '#1a1a1a',
      interiorMaterial: 'leather',
      stitchingColor: '#c9a84c',
      seatStyle: 'sport',
      dashboardFinish: 'carbon-fiber',
      ambientLightColor: '#c9a84c',

      // Door State
      driverDoorOpen: false,
      passengerDoorOpen: false,
      hoodOpen: false,
      trunkOpen: false,

      // Lighting State
      headlightsOn: false,
      tailLightsOn: false,
      drlOn: true,
      interiorLightsOn: false,
      hazardLightsOn: false,

      // Camera State
      cameraView: 'front-three-quarter',
      cameraAutoRotate: true,
      cameraZoom: 5,
      previousView: 'front-three-quarter',

      // Performance Display
      showPerformancePanel: false,
      activeHotspot: null,
      activeInfoPanel: null,

      // UI State
      configuratorMenuOpen: false,
      activeConfigSection: 'paint',
      sidebarCollapsed: false,
      loading: false,
      soundEnabled: true,
      soundVolume: 0.5,

      // Actions - Paint
      setPaintColor: (color) => set({ paintColor: color }),
      setPaintType: (type) => set({ paintType: type }),
      setPaintFinish: (finish) => set({ paintFinish: finish }),
      setSecondaryColor: (color) => set({ secondaryColor: color }),
      toggleTwoTone: () => set((s) => ({ twoToneEnabled: !s.twoToneEnabled })),
      addCustomColor: (color) => set((s) => ({ customColors: [...s.customColors, color] })),

      // Actions - Wheels
      setWheelStyle: (style) => set({ wheelStyle: style }),
      setWheelSize: (size) => set({ wheelSize: size }),
      setWheelColor: (color) => set({ wheelColor: color }),
      setCaliperColor: (color) => set({ caliperColor: color }),
      setBrakeDiscStyle: (style) => set({ brakeDiscStyle: style }),

      // Actions - Interior
      setInteriorColor: (color) => set({ interiorColor: color }),
      setInteriorMaterial: (material) => set({ interiorMaterial: material }),
      setStitchingColor: (color) => set({ stitchingColor: color }),
      setSeatStyle: (style) => set({ seatStyle: style }),
      setDashboardFinish: (finish) => set({ dashboardFinish: finish }),
      setAmbientLightColor: (color) => set({ ambientLightColor: color }),

      // Actions - Doors
      toggleDriverDoor: () => set((s) => ({ driverDoorOpen: !s.driverDoorOpen })),
      togglePassengerDoor: () => set((s) => ({ passengerDoorOpen: !s.passengerDoorOpen })),
      openBothDoors: () => set({ driverDoorOpen: true, passengerDoorOpen: true }),
      closeAllDoors: () => set({ driverDoorOpen: false, passengerDoorOpen: false }),
      toggleHood: () => set((s) => ({ hoodOpen: !s.hoodOpen })),
      toggleTrunk: () => set((s) => ({ trunkOpen: !s.trunkOpen })),

      // Actions - Lighting
      toggleHeadlights: () => set((s) => ({ headlightsOn: !s.headlightsOn })),
      toggleTailLights: () => set((s) => ({ tailLightsOn: !s.tailLightsOn })),
      toggleDRL: () => set((s) => ({ drlOn: !s.drlOn })),
      toggleInteriorLights: () => set((s) => ({ interiorLightsOn: !s.interiorLightsOn })),
      toggleHazardLights: () => set((s) => ({ hazardLightsOn: !s.hazardLightsOn })),

      // Actions - Camera
      setCameraView: (view) => {
        const prev = get().cameraView;
        set({ cameraView: view, previousView: prev });
      },
      setCameraAutoRotate: (rotate) => set({ cameraAutoRotate: rotate }),
      setCameraZoom: (zoom) => set({ cameraZoom: zoom }),

      // Actions - UI
      togglePerformancePanel: () => set((s) => ({ showPerformancePanel: !s.showPerformancePanel })),
      setActiveHotspot: (hotspot) => set({ activeHotspot: hotspot }),
      setActiveInfoPanel: (panel) => set({ activeInfoPanel: panel }),
      toggleConfiguratorMenu: () => set((s) => ({ configuratorMenuOpen: !s.configuratorMenuOpen })),
      setActiveConfigSection: (section) => set({ activeConfigSection: section }),
      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setLoading: (loading) => set({ loading }),
      toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),
      setSoundVolume: (volume) => set({ soundVolume: volume }),

      // Reset
      resetConfig: () =>
        set({
          paintColor: '#c41e3a',
          paintType: 'metallic',
          paintFinish: 'gloss',
          secondaryColor: '#1a1a1a',
          twoToneEnabled: false,
          wheelStyle: 'forged-monoblock',
          wheelSize: 21,
          wheelColor: '#2a2a2a',
          caliperColor: '#ff2800',
          brakeDiscStyle: 'carbon-ceramic',
          interiorColor: '#1a1a1a',
          interiorMaterial: 'leather',
          stitchingColor: '#c9a84c',
          seatStyle: 'sport',
          dashboardFinish: 'carbon-fiber',
          ambientLightColor: '#c9a84c',
          driverDoorOpen: false,
          passengerDoorOpen: false,
          hoodOpen: false,
          trunkOpen: false,
        }),
    }),
    {
      name: 'hypercar-config',
      partialize: (state) => ({
        paintColor: state.paintColor,
        paintType: state.paintType,
        paintFinish: state.paintFinish,
        secondaryColor: state.secondaryColor,
        twoToneEnabled: state.twoToneEnabled,
        wheelStyle: state.wheelStyle,
        wheelSize: state.wheelSize,
        wheelColor: state.wheelColor,
        caliperColor: state.caliperColor,
        brakeDiscStyle: state.brakeDiscStyle,
        interiorColor: state.interiorColor,
        interiorMaterial: state.interiorMaterial,
        stitchingColor: state.stitchingColor,
        seatStyle: state.seatStyle,
        dashboardFinish: state.dashboardFinish,
        ambientLightColor: state.ambientLightColor,
        soundEnabled: state.soundEnabled,
        soundVolume: state.soundVolume,
      }),
    }
  )
);

export default useCarStore;