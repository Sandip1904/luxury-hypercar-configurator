// src/components/Utilities/LazyImage.jsx
import React, { useState, useEffect, useRef } from 'react';

export default function LazyImage({ src, alt, className, style, onLoad }) {
  const [loaded, setLoaded] = useState(false);
  const [inView, setInView] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );
    if (imgRef.current) observer.observe(imgRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={imgRef} className={className} style={{ position: 'relative', ...style }}>
      {!loaded && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(135deg, #1a1a1a, #2a2a2a)',
            animation: 'shimmer 1.5s infinite',
          }}
        />
      )}
      {inView && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => {
            setLoaded(true);
            if (onLoad) onLoad();
          }}
          style={{
            opacity: loaded ? 1 : 0,
            transition: 'opacity 0.5s ease',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      )}
    </div>
  );
}