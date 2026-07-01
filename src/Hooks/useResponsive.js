// src/Hooks/useResponsive.js
import { useState, useEffect } from 'react';

export default function useResponsive() {
  const [breakpoint, setBreakpoint] = useState('desktop');
  const [dimensions, setDimensions] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1920,
    height: typeof window !== 'undefined' ? window.innerHeight : 1080,
  });

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setDimensions({ width: w, height: h });
      if (w >= 1440) setBreakpoint('desktop');
      else if (w >= 1024) setBreakpoint('laptop');
      else if (w >= 768) setBreakpoint('tablet');
      else setBreakpoint('mobile');
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isDesktop = breakpoint === 'desktop';
  const isLaptop = breakpoint === 'laptop';
  const isTablet = breakpoint === 'tablet';
  const isMobile = breakpoint === 'mobile';
  const isTouchDevice = isTablet || isMobile;

  return { breakpoint, dimensions, isDesktop, isLaptop, isTablet, isMobile, isTouchDevice };
}