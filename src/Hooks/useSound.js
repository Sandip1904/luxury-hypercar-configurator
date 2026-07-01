// src/Hooks/useSound.js
import { useCallback, useRef, useEffect } from 'react';
import useCarStore from '../Store/useCarStore';

const audioContextRef = { current: null };
const audioBuffers = {};

const getAudioContext = () => {
  if (!audioContextRef.current) {
    audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioContextRef.current;
};

const generateEngineSound = (ctx, rpm, duration = 2) => {
  const sampleRate = ctx.sampleRate;
  const length = sampleRate * duration;
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  const baseFreq = 55 + (rpm / 10000) * 220;
  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    const freq = baseFreq + Math.sin(t * 8) * (rpm / 2000);
    const envelope = Math.exp(-t * 0.3) * 0.15;
    data[i] =
      (Math.sin(2 * Math.PI * freq * t) * 0.4 +
        Math.sin(2 * Math.PI * freq * 2 * t) * 0.3 +
        Math.sin(2 * Math.PI * freq * 0.5 * t) * 0.2 +
        (Math.random() - 0.5) * 0.05) *
      envelope;
  }
  return buffer;
};

const generateClickSound = (ctx) => {
  const sampleRate = ctx.sampleRate;
  const length = sampleRate * 0.05;
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    data[i] = Math.sin(2 * Math.PI * 3000 * t) * Math.exp(-t * 80) * 0.3;
  }
  return buffer;
};

const generateDoorSound = (ctx) => {
  const sampleRate = ctx.sampleRate;
  const length = sampleRate * 0.4;
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    const freq = 200 + Math.sin(t * 12) * 80;
    data[i] = Math.sin(2 * Math.PI * freq * t) * Math.exp(-t * 4) * 0.25;
  }
  return buffer;
};

export default function useSound() {
  const soundEnabled = useCarStore((s) => s.soundEnabled);
  const soundVolume = useCarStore((s) => s.soundVolume);
  const gainNodeRef = useRef(null);
  const currentSourceRef = useRef(null);

  useEffect(() => {
    const ctx = getAudioContext();
    gainNodeRef.current = ctx.createGain();
    gainNodeRef.current.gain.value = soundVolume;
    gainNodeRef.current.connect(ctx.destination);
    return () => {
      if (currentSourceRef.current) {
        try {
          currentSourceRef.current.stop();
        } catch {}
      }
    };
  }, []);

  useEffect(() => {
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = soundEnabled ? soundVolume : 0;
    }
  }, [soundEnabled, soundVolume]);

  const playEngineSound = useCallback(
    (rpm) => {
      if (!soundEnabled) return;
      const ctx = getAudioContext();
      if (currentSourceRef.current) {
        try {
          currentSourceRef.current.stop();
        } catch {}
      }
      const buffer = generateEngineSound(ctx, rpm);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      source.connect(gainNodeRef.current);
      source.start();
      currentSourceRef.current = source;
    },
    [soundEnabled]
  );

  const playClick = useCallback(() => {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    const cacheKey = 'click';
    if (!audioBuffers[cacheKey]) {
      audioBuffers[cacheKey] = generateClickSound(ctx);
    }
    const source = ctx.createBufferSource();
    source.buffer = audioBuffers[cacheKey];
    source.connect(gainNodeRef.current);
    source.start();
  }, [soundEnabled]);

  const playDoorSound = useCallback(() => {
    if (!soundEnabled) return;
    const ctx = getAudioContext();
    const cacheKey = 'door';
    if (!audioBuffers[cacheKey]) {
      audioBuffers[cacheKey] = generateDoorSound(ctx);
    }
    const source = ctx.createBufferSource();
    source.buffer = audioBuffers[cacheKey];
    source.connect(gainNodeRef.current);
    source.start();
  }, [soundEnabled]);

  const stopEngine = useCallback(() => {
    if (currentSourceRef.current) {
      try {
        currentSourceRef.current.stop();
      } catch {}
      currentSourceRef.current = null;
    }
  }, []);

  return { playEngineSound, playClick, playDoorSound, stopEngine };
}