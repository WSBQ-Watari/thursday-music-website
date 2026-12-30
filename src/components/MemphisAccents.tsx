import React from 'react';

/**
 * Memphis Design Geometric Motifs
 * Used selectively for visual rhythm and framing (Hero & decorative edges).
 */

export const MemphisDotMatrix: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = '#C7CAD3',
}) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    {[0, 1, 2, 3].map((row) =>
      [0, 1, 2, 3].map((col) => (
        <circle
          key={`${row}-${col}`}
          cx={10 + col * 20}
          cy={10 + row * 20}
          r="2.4"
          fill={color}
          fillOpacity="0.45"
        />
      ))
    )}
  </svg>
);

export const MemphisSquiggle: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = '#36D6C3',
}) => (
  <svg
    viewBox="0 0 120 32"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <path
      d="M4 22 L18 8 L32 22 L46 8 L60 22 L74 8 L88 22 L102 8 L116 22"
      stroke={color}
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const MemphisOrbitCluster: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <circle cx="52" cy="54" r="24" stroke="#7564FF" strokeWidth="2.5" strokeDasharray="6 6" />
    <circle cx="88" cy="28" r="7" fill="#FF5C8A" />
    <polygon points="24,88 38,80 35,96" fill="#FFB347" />
    <rect x="76" y="76" width="16" height="16" rx="4" stroke="#36D6C3" strokeWidth="2.5" />
  </svg>
);

