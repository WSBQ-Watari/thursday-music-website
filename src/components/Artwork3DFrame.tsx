import React, { useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Artwork3DFrameProps {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
  accentColor?: string;
  withVinyl?: boolean;
  initialTiltDeg?: number;
  className?: string;
}

/**
 * Lightweight 3D UI Artwork Frame
 * Uses GPU-accelerated CSS 3D perspective & subtle pointer tracking
 * without loading heavy WebGL bundles.
 */
export const Artwork3DFrame: React.FC<Artwork3DFrameProps> = ({
  src,
  alt,
  title,
  subtitle,
  accentColor = '#7564FF',
  withVinyl = false,
  initialTiltDeg = 0,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 12).toFixed(2)),
      ry: Number((px * 14).toFixed(2)),
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      className={`relative [perspective:900px] ${className}`}
    >
      {withVinyl && (
        <div
          aria-hidden="true"
          className="skeuo-vinyl absolute -right-10 top-4 h-[85%] w-[85%] rounded-full opacity-85 transition-transform duration-300"
          style={{
            transform: prefersReducedMotion
              ? undefined
              : `translateZ(-20px) rotate(${initialTiltDeg + tilt.ry * 0.6}deg)`,
          }}
        />
      )}

      <div
        className="neu-raised relative rounded-3xl p-2.5 transition-transform duration-200 ease-out"
        style={{
          transform: prefersReducedMotion
            ? `rotate(${initialTiltDeg}deg)`
            : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) rotate(${initialTiltDeg}deg)`,
          transformStyle: 'preserve-3d',
          boxShadow: `0 22px 48px rgba(0, 0, 0, 0.72), 0 0 36px ${accentColor}26`,
        }}
      >
        <div className="relative overflow-hidden rounded-2xl border border-white/15">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="aspect-square w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/35 via-transparent to-white/15"
          />
        </div>

        {(title || subtitle) && (
          <div
            className="mt-2.5 px-1 text-left"
            style={{ transform: 'translateZ(18px)' }}
          >
            {title && (
              <p className="truncate font-display text-xs font-bold text-[#F3F3F5]">{title}</p>
            )}
            {subtitle && (
              <p className="truncate text-[10px] text-[#C7CAD3]">{subtitle}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

