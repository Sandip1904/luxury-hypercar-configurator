// src/Hooks/useGSAPScroll.js
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function useGSAPScroll(animationConfig = {}) {
  const ref = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!triggerRef.current) return;
    const ctx = gsap.context(() => {
      const defaults = {
        scrollTrigger: {
          trigger: triggerRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        },
        ...animationConfig,
      };
      if (ref.current) {
        gsap.fromTo(ref.current, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 1, ...defaults });
      }
    }, triggerRef);
    return () => ctx.revert();
  }, [animationConfig]);

  return { ref, triggerRef };
}