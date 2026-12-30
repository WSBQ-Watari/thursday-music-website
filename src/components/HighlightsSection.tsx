import React, { useState } from 'react';
import { Monitor, Moon, Radio, Repeat, Shuffle, SlidersHorizontal, Sparkles, Sun, Wifi } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

type QueueMode = 'shuffle' | 'repeat' | 'radio';

const HIGHLIGHTS = [
  {
    icon: Sparkles,
    title: 'UI Bug Fixes & Polish',
    description:
      'Fixed Android layout alignment glitches alongside smooth 60 FPS GPU-rendered Desktop builds.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Upgraded Sound Quality',
    description:
      'JioSaavn 320 kbps & lossless FLAC defaults, DJ Automix curves, Dolby Atmos, Spatial Audio, and float USB DAC output.',
  },
  {
    icon: Wifi,
    title: 'Synced Lyrics & Connect',
    description:
      '17 lyric providers with romanization & Shazam fix, plus Thursday Connect LAN handoff between Android and Desktop.',
  },
  {
    icon: Monitor,
    title: 'Desktop Client is Out',
    description:
      'Native Go + mygo installers for Windows, macOS, and Linux alongside v1.3.3 (arm64) & v1.3.1 (32-bit) Android APKs.',
  },
];

export const HighlightsSection: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [queueMode, setQueueMode] = useState<QueueMode>('shuffle');
  const [hapticsOn, setHapticsOn] = useState(true);

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="py-20 sm:py-28 bg-[var(--bg-base)] border-b border-[var(--border-subtle)]"
    >
      <div id="highlights" className="scroll-mt-20" aria-hidden="true" />
      <div id="desktop" className="scroll-mt-20" aria-hidden="true" />
      <div id="about" className="scroll-mt-20" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-12">
        <div className="max-w-2xl text-left space-y-3">
          <h2
            id="features-heading"
            className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-pearl"
          >
            Built clean. Upgraded for v1.3.3.
          </h2>
          <p className="text-sm sm:text-base text-silver">
            Engineered across mobile and desktop without clutter — focused purely on sound, lyrics, and speed.
          </p>
        </div>

        {/* Clean Architectural 4-Column Feature Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 border-y border-[var(--border-subtle)] py-10 text-left">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="space-y-3 min-w-0">
                <span className="neu-inset inline-flex h-9 w-9 items-center justify-center rounded-xl text-[var(--color-accent)]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-base font-bold text-pearl">{item.title}</h3>
                <p className="text-xs sm:text-sm leading-relaxed text-silver">{item.description}</p>
              </div>
            );
          })}
        </div>

        {/* Compact Settings & Appearance Row */}
        <div className="surface-card rounded-2xl p-5 sm:p-6 grid grid-cols-1 gap-6 lg:grid-cols-12 items-center text-left">
          <div className="lg:col-span-4 min-w-0 flex items-center gap-3.5">
            <span className="neu-inset flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[var(--color-accent)]">
              <Monitor className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-display text-sm font-bold text-pearl">
                Interactive App Controls
              </p>
              <p className="text-xs text-silver">
                Switch light/dark theme or preview queue &amp; haptic toggles.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 min-w-0 flex flex-wrap items-center justify-start lg:justify-end gap-3 sm:gap-4">
            {/* Theme Selector */}
            <div className="neu-inset inline-flex flex-wrap max-w-full rounded-full p-1">
              <button
                type="button"
                onClick={() => setTheme('dark')}
                aria-pressed={theme === 'dark'}
                aria-label="Dark Mode"
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-[var(--bg-surface)] text-pearl shadow-sm'
                    : 'text-silver hover:text-pearl'
                }`}
              >
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Dark Mode</span>
              </button>
              <button
                type="button"
                onClick={() => setTheme('light')}
                aria-pressed={theme === 'light'}
                aria-label="Light Mode"
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                  theme === 'light'
                    ? 'bg-[var(--bg-surface)] text-pearl shadow-sm'
                    : 'text-silver hover:text-pearl'
                }`}
              >
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Light Mode</span>
              </button>
            </div>

            {/* Playback Mode Preset */}
            <div className="neu-inset inline-flex flex-wrap max-w-full rounded-full p-1">
              {(
                [
                  { id: 'shuffle', label: 'Shuffle', icon: <Shuffle className="h-3 w-3" /> },
                  { id: 'repeat', label: 'Repeat', icon: <Repeat className="h-3 w-3" /> },
                  { id: 'radio', label: 'Radio', icon: <Radio className="h-3 w-3" /> },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setQueueMode(m.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                    queueMode === m.id
                      ? 'bg-[var(--bg-surface)] text-pearl shadow-sm'
                      : 'text-silver hover:text-pearl'
                  }`}
                >
                  {m.icon}
                  <span>{m.label}</span>
                </button>
              ))}
            </div>

            {/* Haptic Switch */}
            <div className="flex items-center gap-3">
              <span className="text-xs text-silver">Haptics</span>
              <button
                type="button"
                role="switch"
                aria-checked={hapticsOn}
                aria-label="Toggle personalization haptic ticks preview"
                onClick={() => setHapticsOn((v) => !v)}
                className={`h-6 w-11 rounded-full p-0.5 transition-colors cursor-pointer ${
                  hapticsOn ? 'bg-[var(--color-accent)]' : 'bg-[var(--bg-raised)] border border-[var(--border-subtle)]'
                }`}
              >
                <span
                  className={`block h-5 w-5 rounded-full transition-transform ${
                    hapticsOn ? 'translate-x-5 bg-[var(--color-accent-ink)]' : 'translate-x-0 bg-silver'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
