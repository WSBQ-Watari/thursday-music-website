import React from 'react';

interface ScallopBadgeProps {
  children?: React.ReactNode;
  className?: string;
}

/**
 * Signature 10-lobe scalloped badge inspired directly by Thursday Music's
 * Play/Pause button and "Desktop Client is Out" Material Expressive emblem.
 */
export const ScallopBadge: React.FC<ScallopBadgeProps> = ({
  children,
  className = 'h-10 w-10 text-[#9CB2FF]',
}) => {
  return (
    <span className={`relative inline-flex items-center justify-center shrink-0 ${className}`}>
      <svg
        viewBox="0 0 100 100"
        fill="currentColor"
        aria-hidden="true"
        className="h-full w-full"
      >
        <path d="M50 3C55 3 59 7.8 63.6 9.3C68.3 10.8 73.7 8.4 77.7 11.4C81.8 14.3 82.6 20.4 86 24.4C89.5 28.4 95.3 30.2 96.8 34.9C98.3 39.6 95.1 44.9 95.1 50C95.1 55.1 98.3 60.4 96.8 65.1C95.3 69.8 89.5 71.6 86 75.6C82.6 79.6 81.8 85.7 77.7 88.6C73.7 91.6 68.3 89.2 63.6 90.7C59 92.2 55 97 50 97C45 97 41 92.2 36.4 90.7C31.7 89.2 26.3 91.6 22.3 88.6C18.2 85.7 17.4 79.6 14 75.6C10.5 71.6 4.7 69.8 3.2 65.1C1.7 60.4 4.9 55.1 4.9 50C4.9 44.9 1.7 39.6 3.2 34.9C4.7 30.2 10.5 28.4 14 24.4C17.4 20.4 18.2 14.3 22.3 11.4C26.3 8.4 31.7 10.8 36.4 9.3C41 7.8 45 3 50 3Z" />
      </svg>
      {children && (
        <span className="absolute inset-0 flex items-center justify-center">
          {children}
        </span>
      )}
    </span>
  );
};
