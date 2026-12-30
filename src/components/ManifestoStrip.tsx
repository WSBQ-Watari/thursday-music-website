import React from 'react';

const ITEMS = [
  'HOLIDAY EDITION v1.3',
  'ANDROID & PC LAUNCHED',
  'UPGRADED STUDIO CLARITY',
  'THURSDAY WRAPPED 2026',
  'AI HUB LYRICS',
  'UI BUGS FIXED',
  'ZERO ADS · FREE',
  'CRAFTED BY PARV GAUR',
];

export const ManifestoStrip: React.FC = () => {
  const renderTrack = () => (
    <div className="flex items-center gap-8 px-4 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-silver shrink-0">
      {ITEMS.map((item) => (
        <React.Fragment key={item}>
          <span>{item}</span>
          <span className="text-[var(--color-accent)]" aria-hidden="true">✦</span>
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div
      className="marquee-strip overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-surface)] py-3.5 select-none"
      aria-label="Thursday Music v1.3 highlights"
    >
      <div className="marquee-track">
        {renderTrack()}
        <div aria-hidden="true">{renderTrack()}</div>
      </div>
    </div>
  );
};
