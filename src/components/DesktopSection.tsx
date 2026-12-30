import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AudioWaveform,
  Monitor,
  Moon,
  Radio,
  Repeat,
  Shuffle,
  Sliders,
  Sparkles,
  Sun,
} from 'lucide-react';
import { entranceTransition } from '../config/motion';
import { useTheme } from '../context/ThemeContext';
import { ScallopBadge } from './ScallopBadge';
import brandLogoImg from '../assets/logo.jpg';
import nowPlayingArtwork from '../assets/artworks/album-nocturne.jpg';

type QueueMode = 'shuffle' | 'repeat' | 'radio';

export const DesktopSection: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [queueMode, setQueueMode] = useState<QueueMode>('shuffle');
  const [hapticsOn, setHapticsOn] = useState(true);

  return (
    <section
      id="desktop"
      aria-labelledby="desktop-heading"
      className="relative overflow-hidden py-20 sm:py-24 bg-[var(--bg-base)] border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={entranceTransition()}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 text-left"
        >
          <div className="space-y-3">
            <p className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-accent)]">
              <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
              04 / DESKTOP CLIENT IS OUT
            </p>
            <h2
              id="desktop-heading"
              className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.06] text-pearl"
            >
              A bigger canvas.
              <br />
              The same <em className="editorial-em text-champagne-foil">feeling.</em>
            </h2>
          </div>

          <div className="max-w-xs space-y-3">
            <p className="text-xs sm:text-sm leading-relaxed text-silver">
              Announced right inside v1.3 — Thursday Music is now out for PC alongside your Android device.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full neu-inset px-3.5 py-1.5 text-xs font-semibold text-pearl">
              <ScallopBadge className="h-5 w-5 text-[var(--color-accent)]">
                <Sparkles className="h-2.5 w-2.5 text-[#07070A]" aria-hidden="true" />
              </ScallopBadge>
              <span>Desktop Client Launched</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={entranceTransition(0.08)}
          className="glass-surface rounded-[26px] p-2.5 sm:p-3.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-2.5 mb-2 border-b border-[var(--border-subtle)] text-xs">
            <span className="inline-flex items-center gap-2 font-bold text-pearl">
              <img
                src={brandLogoImg}
                alt=""
                aria-hidden="true"
                className="h-5 w-5 rounded-full object-cover"
              />
              <span>Thursday Music</span>
              <span className="font-mono text-[9px] tracking-[0.18em] text-silver uppercase">
                / DESKTOP &amp; APPEARANCE
              </span>
            </span>

            <div className="neu-inset inline-flex items-center gap-1 rounded-full p-1">
              <button
                type="button"
                onClick={() => setTheme('dark')}
                aria-pressed={theme === 'dark'}
                aria-label="Dark Mode"
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-[var(--color-accent)] text-[#07070A]'
                    : 'text-silver hover:text-pearl'
                }`}
              >
                <Moon className="h-3 w-3" aria-hidden="true" />
                <span>Dark Mode</span>
              </button>
              <button
                type="button"
                onClick={() => setTheme('light')}
                aria-pressed={theme === 'light'}
                aria-label="Light Mode"
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition cursor-pointer ${
                  theme === 'light'
                    ? 'bg-[var(--color-accent)] text-white'
                    : 'text-silver hover:text-pearl'
                }`}
              >
                <Sun className="h-3 w-3" aria-hidden="true" />
                <span>Light Mode</span>
              </button>
            </div>
          </div>

          <div className="rounded-[20px] bg-[var(--bg-inset)] border border-[var(--border-subtle)] p-5 sm:p-8 grid gap-6 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 flex items-center gap-4">
              <img
                src={nowPlayingArtwork}
                alt="Thursday Music Desktop cover preview"
                className="h-24 w-24 sm:h-28 sm:w-28 rounded-2xl object-cover shadow-lg border border-white/10 shrink-0"
              />
              <div className="text-left space-y-1">
                <span className="inline-block rounded-full bg-[var(--color-accent)]/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--color-accent)]">
                  PC CLIENT OUT
                </span>
                <h3 className="font-display text-xl font-bold text-pearl">
                  Thursday for PC
                </h3>
                <p className="text-xs text-silver">
                  Synchronized lyrics, full-canvas artwork, and upgraded audio right on desktop.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2 items-center">
              <div className="neu-raised rounded-2xl p-4 space-y-2.5 text-left">
                <span className="font-mono text-[10px] uppercase tracking-wider text-silver block">
                  Queue Deck Preset
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: 'shuffle', label: 'Shuffle', icon: <Shuffle className="h-3.5 w-3.5" /> },
                      { id: 'repeat', label: 'Repeat', icon: <Repeat className="h-3.5 w-3.5" /> },
                      { id: 'radio', label: 'Radio', icon: <Radio className="h-3.5 w-3.5" /> },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setQueueMode(m.id)}
                      className={`flex items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-semibold transition cursor-pointer ${
                        queueMode === m.id
                          ? 'bg-[var(--color-accent)] text-[#07070A]'
                          : 'neu-inset text-silver hover:text-pearl'
                      }`}
                    >
                      {m.icon}
                      <span>{m.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="neu-raised rounded-2xl p-4 flex items-center justify-between gap-3">
                <div className="text-left">
                  <p className="text-xs font-semibold text-pearl">Haptic Feedback</p>
                  <p className="text-[11px] text-silver">
                    {hapticsOn ? 'Tactile ticks active' : 'Muted'}
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={hapticsOn}
                  aria-label="Toggle personalization haptic ticks preview"
                  onClick={() => setHapticsOn((v) => !v)}
                  className={`h-7 w-12 rounded-full p-1 transition-colors cursor-pointer shrink-0 ${
                    hapticsOn ? 'bg-[var(--color-accent)]' : 'bg-[var(--bg-inset)]'
                  }`}
                >
                  <span
                    className={`block h-5 w-5 rounded-full transition-transform ${
                      hapticsOn ? 'translate-x-5 bg-[#07070A] shadow' : 'translate-x-0 bg-silver'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-3 pt-3 pb-1 text-left">
            <span className="inline-flex items-center gap-2 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-silver">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
              INTERACTIVE WORKSPACE
            </span>
            <p className="text-xs text-silver">
              Switch Midnight Noir Dark &amp; Winter Ivory Light modes live right here.
            </p>
          </div>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-3 pt-4 border-t border-[var(--border-subtle)] text-left">
          <div className="flex items-start gap-3">
            <AudioWaveform className="h-5 w-5 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-xs text-silver">
              <strong className="block text-pearl text-sm font-semibold mb-0.5">
                Big sound. Every detail.
              </strong>
              Upgraded playback clarity, right at your desk.
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Sliders className="h-5 w-5 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-xs text-silver">
              <strong className="block text-pearl text-sm font-semibold mb-0.5">
                Zero bloat or ads.
              </strong>
              Pure focus on albums, queue, and lyrics.
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Monitor className="h-5 w-5 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-xs text-silver">
              <strong className="block text-pearl text-sm font-semibold mb-0.5">
                Built by Parv Gaur.
              </strong>
              Engineered independently under Thursday AI.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
