import React from 'react';
import brandLogoImg from '../assets/logo.jpg';

interface BrandLogoProps {
  showSubBrand?: boolean;
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  showSubBrand = false,
  showWordmark = true,
  size = 'md',
}) => {
  const iconBoxClasses =
    size === 'lg'
      ? 'h-14 w-14 rounded-2xl'
      : size === 'sm'
        ? 'h-9 w-9 rounded-xl'
        : 'h-11 w-11 rounded-2xl';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span
        className={`${iconBoxClasses} relative inline-flex items-center justify-center shrink-0 overflow-hidden border border-white/15 shadow-lg`}
        aria-hidden="true"
      >
        <img
          src={brandLogoImg}
          alt="Thursday Music Logo"
          className="h-full w-full object-cover"
        />
      </span>
      {showWordmark && (
        <span className="flex flex-col leading-none text-left">
          <span
            className={`font-display font-bold tracking-[-0.02em] text-pearl ${
              size === 'lg' ? 'text-lg' : 'text-[15px]'
            }`}
          >
            Thursday Music
          </span>
          {showSubBrand && (
            <span className="mt-1 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#9CB2FF]">
              by Thursday AI
            </span>
          )}
        </span>
      )}
    </span>
  );
};
