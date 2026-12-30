import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AudioWaveform,
  Check,
  Download,
  Headphones,
  Mic2,
  Monitor,
  Sliders,
  Sparkles,
} from 'lucide-react';
import { entranceTransition } from '../config/motion';
import { ScallopBadge } from './ScallopBadge';

const SOUND_WAVE_HEIGHTS = [
  22, 48, 72, 92, 44, 66, 86, 38, 60, 96, 48, 74, 34, 84, 56, 90, 42, 68, 82, 46, 64, 88, 36, 58,
  78, 40,
];

const LYRIC_LINES = [
  'Get lost in the moment',
  'Feel every word.',
  'Let the music take you',
];

export const SoundAndFeaturesSection: React.FC = () => {
  const [selectedLyric, setSelectedLyric] = useState(1);

  return (
    <div className="bg-[var(--bg-base)] transition-colors duration-300">
      {/* =========================================================
          01 / SOUND COMES FIRST
          ========================================================= */}
      <section
        id="sound"
        aria-labelledby="sound-title"
        className="mx-auto max-w-6xl px-4 sm:px-6 pt-20 sm:pt-24 pb-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={entranceTransition()}
          className="neu-raised rounded-[28px] sm:rounded-[34px] p-6 sm:p-12 grid gap-10 lg:grid-cols-2 items-center"
        >
          <div className="space-y-4 text-left">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-accent)]">
              01 / SOUND COMES FIRST
            </p>
            <h2
              id="sound-title"
              className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.06] text-pearl"
            >
              Every detail.
              <br />
              Every <em className="editorial-em text-champagne-foil">feeling.</em>
            </h2>
            <p className="max-w-md text-sm sm:text-base leading-relaxed text-silver">
              Give your favorite tracks room to breathe. Version 1.3 upgrades playback clarity, squashes UI glitches, and adds seamless transitions — across both Android and PC.
            </p>
          </div>

          <div className="neu-inset rounded-3xl p-6 sm:p-7 space-y-5 relative overflow-hidden">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-silver">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[var(--color-accent)]" />
                STUDIO ENGINE
              </span>
              <AudioWaveform className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
            </div>

            <div>
              <div className="font-display text-5xl sm:text-6xl font-extrabold tracking-[-0.04em] text-champagne-foil leading-none">
                HI-FI
              </div>
              <p className="mt-2 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-silver">
                UPGRADED v1.3 CLARITY
              </p>
            </div>

            <div aria-hidden="true" className="flex items-center justify-between gap-1 h-20 py-2">
              {SOUND_WAVE_HEIGHTS.map((pct, i) => (
                <span
                  key={i}
                  className="wave-bar flex-1 max-w-[6px] rounded-full bg-[var(--color-accent)]"
                  style={{
                    height: `${pct}%`,
                    opacity: i % 4 === 0 ? 1 : i % 2 === 0 ? 0.72 : 0.42,
                  }}
                />
              ))}
            </div>

            <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs text-silver">
              <span>
                Zero Ads ·{' '}
                <strong className="text-pearl font-semibold">Upgraded Sound Quality</strong>
              </span>
              <span className="font-mono text-[10px] text-[var(--color-accent)]">ANDROID + PC</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* =========================================================
          02 / THE GOOD STUFF
          ========================================================= */}
      <section
        id="features"
        aria-labelledby="features-title"
        className="mx-auto max-w-6xl px-4 sm:px-6 py-20 sm:py-24 space-y-12"
      >
        <div id="highlights" className="scroll-mt-20" aria-hidden="true" />
        <div id="about" className="scroll-mt-20" aria-hidden="true" />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={entranceTransition()}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="space-y-3 text-left">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--color-accent)]">
              02 / THE GOOD STUFF
            </p>
            <h2
              id="features-title"
              className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.06] text-pearl"
            >
              A little less ordinary.
              <br />A lot more <em className="editorial-em text-champagne-foil">yours.</em>
            </h2>
          </div>
          <p className="text-sm text-silver max-w-xs text-left md:text-right">
            Built for year-end playlists, late nights, and every drive into the New Year.
          </p>
        </motion.div>

        {/* 3 Luxury Editorial Cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {/* Card 1: Wrapped 2026 & Discovery */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={entranceTransition(0)}
            className="group neu-raised neu-raised-interactive rounded-[26px] p-6 flex flex-col justify-between gap-6"
          >
            <div className="flex items-center justify-between">
              <span className="neu-inset flex h-9 w-9 items-center justify-center rounded-full text-[var(--color-accent)]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="rounded-full bg-[var(--color-accent)]/15 border border-[var(--color-accent)]/35 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--color-accent)]">
                WRAPPED 2026
              </span>
            </div>

            <div className="h-40 flex items-center justify-center">
              <div className="relative h-32 w-32 rounded-full border border-[var(--color-accent)]/35 bg-[var(--bg-inset)] flex items-center justify-center transition-transform duration-700 group-hover:rotate-12">
                <div className="absolute inset-3 rounded-full border border-white/10" />
                <ScallopBadge className="h-14 w-14 text-[var(--color-accent)]">
                  <AudioWaveform className="h-5 w-5 text-[#07070A]" aria-hidden="true" />
                </ScallopBadge>
              </div>
            </div>

            <div className="space-y-2 text-left">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-silver">
                SMART DISCOVERY
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-pearl">
                Your next favorite is already waiting.
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-silver">
                Personalized mixes, Thursday Wrapped 2026 recaps, and faster genre search.
              </p>
            </div>
          </motion.article>

          {/* Card 2: Interactive Synced Lyrics */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={entranceTransition(0.06)}
            className="rounded-[26px] p-6 bg-[#131217] text-[#F7F5F0] border border-[#E8C56E]/30 shadow-2xl flex flex-col justify-between gap-6 transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 border border-white/15 text-[#E8C56E]">
                <Mic2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-mono text-[10px] text-[#E8C56E]">AI HUB</span>
            </div>

            <div className="space-y-2.5 py-2 text-left">
              {LYRIC_LINES.map((line, i) => (
                <button
                  key={line}
                  type="button"
                  onClick={() => setSelectedLyric(i)}
                  className={`block w-full text-left font-display transition-all cursor-pointer ${
                    selectedLyric === i
                      ? 'text-xl sm:text-2xl font-bold text-white'
                      : 'text-sm text-white/45 hover:text-white/80'
                  }`}
                >
                  {line}
                </button>
              ))}
              <div className="h-1 w-28 rounded-full bg-white/15 overflow-hidden mt-3">
                <div className="anim-lyric-bar h-full w-full rounded-full bg-[#E8C56E]" />
              </div>
            </div>

            <div className="space-y-2 text-left">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E8C56E]">
                SYNCED LYRICS
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-white">
                Don&apos;t just listen. Sing it back.
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-[#C4C0B8]">
                Real-time karaoke lyrics and AI Hub translations make every chorus feel closer.
              </p>
            </div>
          </motion.article>

          {/* Card 3: Offline + UI Polish v1.3 */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={entranceTransition(0.12)}
            className="neu-raised neu-raised-interactive rounded-[26px] p-6 flex flex-col justify-between gap-6"
          >
            <div className="flex items-center justify-between">
              <span className="neu-inset flex h-9 w-9 items-center justify-center rounded-full text-[var(--color-accent)]">
                <Download className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-mono text-[10px] text-silver">v1.3 POLISH</span>
            </div>

            <div className="relative h-40 flex flex-col items-center justify-center gap-3">
              <div className="relative">
                <Download className="h-14 w-14 text-[var(--color-accent)]" aria-hidden="true" />
                <span className="absolute -right-2 -bottom-1 flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-mint)] text-[#07070A] shadow-md">
                  <Check className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                </span>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-silver">
                42.8 MB LIGHTWEIGHT BUILD
              </p>
            </div>

            <div className="space-y-2 text-left">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-silver">
                OFFLINE &amp; CLEAN UI
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-pearl">
                Good music. Bugs? Fixed in 1.3.
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-silver">
                Offline listening, Extensions plugins, and refined animations with UI glitches gone.
              </p>
            </div>
          </motion.article>
        </div>

        {/* 4 Concise Capability Columns */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 pt-6 border-t border-[var(--border-subtle)] text-left">
          <div className="flex items-start gap-3 text-xs text-silver">
            <Headphones className="h-4 w-4 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong className="text-pearl block mb-0.5">Upgraded Audio Quality</strong>
              Clean studio output tuned for headphones and speakers.
            </span>
          </div>

          <div className="flex items-start gap-3 text-xs text-silver">
            <Sliders className="h-4 w-4 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong className="text-pearl block mb-0.5">Automix &amp; Queue</strong>
              Shuffle, Repeat, Radio, and seamless track ordering.
            </span>
          </div>

          <div className="flex items-start gap-3 text-xs text-silver">
            <Sparkles className="h-4 w-4 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong className="text-pearl block mb-0.5">AI Hub &amp; Extensions</strong>
              Smart lyric translations and third-party plugin support.
            </span>
          </div>

          <div className="flex items-start gap-3 text-xs text-silver">
            <Monitor className="h-4 w-4 text-[var(--color-accent)] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong className="text-pearl block mb-0.5">Android &amp; PC Client</strong>
              Mobile APK v1.3 alongside the brand-new PC edition.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
