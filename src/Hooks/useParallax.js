// src/Hooks/useParallax.js
import { useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';

export default function useParallax(intensity = 0.02) {
  const ref = useRef(null);
  const boundsRef = useRef(null);

  const handleMouseMove = useCallback(
    (e) => {
      if (!ref.current || !boundsRef.current) return;
      const { left, top, width, height } = boundsRef.current;
      const x = (e.clientX - left) / width - 0.5;
      const y = (e.clientY - top) / height - 0.5;
      gsap.to(ref.current, {
        x: x * width * intensity,
        y: y * height * intensity,
        duration: 1.2,
        ease: 'power2.out',
      });
    },
    [intensity]
  );

  const handleMouseLeave = useCallback(() => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 1.5,
      ease: 'power3.out',
    });
  }, []);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    boundsRef.current = element.getBoundingClientRect();
    const updateBounds = () => {
      boundsRef.current = element.getBoundingClientRect();
    };
    window.addEventListener('resize', updateBounds);
    window.addEventListener('scroll', updateBounds);
    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      window.removeEventListener('resize', updateBounds);
      window.removeEventListener('scroll', updateBounds);
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [handleMouseMove, handleMouseLeave]);

  return ref;
}