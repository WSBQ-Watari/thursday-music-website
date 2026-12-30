import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, Moon, Sliders, Smartphone, Sparkles, Sun } from 'lucide-react';
import { entranceTransition } from '../config/motion';
import { previewTracks } from '../config/site';
import { useTheme } from '../context/ThemeContext';

type AnimationPreset = 'expressive' | 'balanced' | 'reduced';
type PlayerLayoutPreset = 'liquid-glass' | 'tactile-deck' | 'artwork-focus';

export const PersonalizationSection: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [glassIntensity, setGlassIntensity] = useState(72);
  const [animationPreset, setAnimationPreset] = useState<AnimationPreset>('balanced');
  const [hapticsOn, setHapticsOn] = useState(true);
  const [playerLayout, setPlayerLayout] = useState<PlayerLayoutPreset>('liquid-glass');

  const track = previewTracks[0];

  return (
    <section
      id="customization"
      aria-labelledby="customization-heading"
      className="py-24 sm:py-28 bg-[var(--bg-base)] border-t border-[var(--border-subtle)] transition-colors duration-200"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={entranceTransition()}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full glass-surface px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF5C8A]">
              Personalization &amp; Appearance
            </span>
            <h2
              id="customization-heading"
              className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-pearl"
            >
              Tune theme, Liquid Glass, motion, and haptics.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-silver">
            Preview Obsidian Dark and Alabaster Light surfaces interactively and shape how Thursday Music responds in real time.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Controls Bento — Order 2 on mobile, Order 1 on Desktop */}
          <div className="order-last lg:order-first lg:col-span-7 grid gap-4 sm:grid-cols-2">
            {/* Live Dark & Light Switcher */}
            <article className="neu-raised rounded-3xl p-6 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="neu-inset flex h-9 w-9 items-center justify-center rounded-xl text-[#7C6BFF]">
                    {theme === 'dark' ? (
                      <Moon className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Sun className="h-4 w-4 text-[#FFB347]" aria-hidden="true" />
                    )}
                  </span>
                  <span className="rounded-full neu-inset px-2.5 py-0.5 font-mono text-[10px] text-[#2CE5C6]">
                    {theme === 'dark' ? 'Obsidian Dark' : 'Alabaster Light'}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-pearl">
                  Theme &amp; Surface Contrast
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-silver">
                  Switch seamlessly between high-contrast OLED dark and crisp studio light across the entire interface.
                </p>
              </div>
              <div className="neu-inset grid grid-cols-2 gap-1.5 rounded-xl p-1">
                <button
                  type="button"
                  onClick={() => setTheme('dark')}
                  aria-pressed={theme === 'dark'}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-medium transition-all ${
                    theme === 'dark'
                      ? 'neu-raised text-pearl shadow-sm'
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
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-medium transition-all ${
                    theme === 'light'
                      ? 'neu-raised text-pearl shadow-sm'
                      : 'text-silver hover:text-pearl'
                  }`}
                >
                  <Sun className="h-3.5 w-3.5 text-[#FFB347]" aria-hidden="true" />
                  <span>Light Mode</span>
                </button>
              </div>
            </article>

            {/* Liquid Glass Opacity */}
            <article className="neu-raised rounded-3xl p-6 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="neu-inset flex h-9 w-9 items-center justify-center rounded-xl text-[#2CE5C6]">
                    <Layers className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#2CE5C6]">
                    {glassIntensity}% Blur
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-pearl">
                  Liquid Glass Depth
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-silver">
                  Dial frost translucency and specular highlight refraction across player decks and floating sheets.
                </p>
              </div>
              <label className="block pt-1">
                <span className="sr-only">Adjust Liquid Glass blur intensity</span>
                <input
                  type="range"
                  min={30}
                  max={100}
                  value={glassIntensity}
                  onChange={(e) => setGlassIntensity(Number(e.target.value))}
                  className="w-full accent-[#2CE5C6] cursor-pointer"
                />
              </label>
            </article>

            {/* Motion Curves */}
            <article className="neu-raised rounded-3xl p-6 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="neu-inset flex h-9 w-9 items-center justify-center rounded-xl text-[#FF5C8A]">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[10px] uppercase text-silver">
                    {animationPreset}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-pearl">
                  Motion Curves
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-silver">
                  Customize transition velocity across screen shifts, artwork zoom, and deck springs.
                </p>
              </div>
              <div className="neu-inset grid grid-cols-3 gap-1 rounded-xl p-1">
                {(['expressive', 'balanced', 'reduced'] as AnimationPreset[]).map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAnimationPreset(preset)}
                    className={`rounded-lg py-1.5 text-[11px] font-medium capitalize transition-all ${
                      animationPreset === preset
                        ? 'neu-raised text-pearl'
                        : 'text-silver hover:text-pearl'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </article>

            {/* Haptic Feedback */}
            <article className="neu-raised rounded-3xl p-6 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="neu-inset flex h-9 w-9 items-center justify-center rounded-xl text-[#FFB347]">
                    <Smartphone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[10px] uppercase text-[#FFB347]">
                    {hapticsOn ? 'Active' : 'Muted'}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-pearl">
                  Tactile Haptics
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-silver">
                  Micro-vibrations on timeline scrubs, queue reordering, and hardware transport taps.
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[var(--border-subtle)]">
                <span className="font-mono text-[11px] text-silver">
                  System Ticks: {hapticsOn ? 'Enabled' : 'Disabled'}
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={hapticsOn}
                  aria-label="Toggle personalization haptic ticks preview"
                  onClick={() => setHapticsOn((v) => !v)}
                  className="neu-inset h-7 w-12 rounded-full p-1"
                >
                  <span
                    className={`block h-5 w-5 rounded-full transition-transform ${
                      hapticsOn
                        ? 'translate-x-5 bg-[#FFB347] shadow-[0_0_8px_#FFB347]'
                        : 'translate-x-0 bg-silver'
                    }`}
                  />
                </button>
              </div>
            </article>
          </div>

          {/* Live Player Surface Preview Console */}
          <div className="order-first lg:order-last lg:col-span-5 neu-raised rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-widest text-silver">
                  Real-Time Preview
                </span>
                <Sliders className="h-4 w-4 text-[#7C6BFF]" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-bold text-pearl">
                Live Surface Preview
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'liquid-glass', label: 'Liquid Glass' },
                  { id: 'tactile-deck', label: 'Tactile Deck' },
                  { id: 'artwork-focus', label: 'Artwork Focus' },
                ] as { id: PlayerLayoutPreset; label: string }[]
              ).map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setPlayerLayout(mode.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                    playerLayout === mode.id
                      ? 'neu-btn-dimensional'
                      : 'neu-inset text-silver hover:text-pearl'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>

            {/* Interactive Preview Stage */}
            <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] p-4 min-h-[240px] flex flex-col justify-end bg-[var(--bg-surface)]">
              <img
                src={track.artwork}
                alt={track.album}
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-300 ${
                  playerLayout === 'artwork-focus'
                    ? 'opacity-90 scale-105'
                    : playerLayout === 'liquid-glass'
                      ? 'opacity-50 blur-md scale-110'
                      : 'opacity-20'
                }`}
              />
              <div
                className={`absolute inset-0 transition-colors duration-200 ${
                  theme === 'dark'
                    ? 'bg-gradient-to-t from-[#050508] via-[#050508]/55 to-transparent'
                    : 'bg-gradient-to-t from-[#F7F8FC] via-[#F7F8FC]/65 to-transparent'
                }`}
              />

              <div
                className="relative z-10 rounded-2xl p-4 border border-white/15 space-y-2 shadow-xl"
                style={{
                  backgroundColor:
                    theme === 'dark'
                      ? `rgba(13, 15, 22, ${(glassIntensity / 100) * 0.85})`
                      : `rgba(255, 255, 255, ${(glassIntensity / 100) * 0.9})`,
                  backdropFilter: `blur(${Math.round(glassIntensity / 3.5)}px)`,
                }}
              >
                <div className="flex items-center justify-between text-[10px] font-mono text-[#2CE5C6]">
                  <span className="uppercase">{playerLayout.replace('-', ' ')}</span>
                  <span>
                    {theme.toUpperCase()} • {animationPreset} • {hapticsOn ? 'Haptics ON' : 'Muted'}
                  </span>
                </div>
                <p className="font-display text-base font-bold text-pearl">{track.title}</p>
                <p className="text-xs text-silver">
                  {track.artist} — {track.album}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
