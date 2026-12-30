import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Minus, Pause, Play, Plus, Share2, SkipBack, SkipForward } from 'lucide-react';
import { previewTracks } from '../config/site';
import { entranceTransition } from '../config/motion';
import { GlassDialog } from './GlassDialog';

export const PlayerExperience: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [trackIdx, setTrackIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [automixOn, setAutomixOn] = useState(true);
  const [lyricsOn, setLyricsOn] = useState(true);
  const [crossfadeMix, setCrossfadeMix] = useState(65);
  const [elapsedSec, setElapsedSec] = useState(44);
  const [shareOpen, setShareOpen] = useState(false);

  const track = previewTracks[trackIdx];
  const totalSec = 216;

  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setElapsedSec((prev) => (prev + 1 >= totalSec ? 0 : prev + 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [isPlaying, prefersReducedMotion]);

  const knobDegrees = -135 + (crossfadeMix / 100) * 270;

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const rem = s % 60;
    return `${mins}:${rem.toString().padStart(2, '0')}`;
  };

  const adjustKnob = (delta: number) => {
    setCrossfadeMix((prev) => Math.max(0, Math.min(100, prev + delta)));
  };

  const activeLyricIdx = Math.floor((elapsedSec / 25) % track.lyrics.length);

  return (
    <section
      id="experience"
      aria-labelledby="player-experience-heading"
      className="py-24 sm:py-32 bg-[var(--bg-base)] border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={entranceTransition()}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#FFB347] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#090A0E]">
              Immersive Experience
            </span>
            <h2
              id="player-experience-heading"
              className="mt-4 font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-pearl"
            >
              Full-screen focus. Tactile playback.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-silver">
            Album artwork depth, music discovery, live synchronized lyrics, skeuomorphic hardware controls, and smooth visual transitions.
          </p>
        </motion.div>

        {/* Skeuomorphic Brushed Aluminum Full-Screen Audio Deck */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={entranceTransition(0.05)}
          className="skeuo-aluminum rounded-[32px] p-6 sm:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[var(--border-subtle)]">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full bg-[#36D6C3] shadow-[0_0_10px_#36D6C3]"
              />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-silver">
                THURSDAY AUDIO DECK • FULL-SCREEN PLAYER
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setShareOpen(true)}
                className="neu-btn inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium"
              >
                <Share2 className="h-3.5 w-3.5 text-[#FF5C8A]" aria-hidden="true" />
                <span>Preview Snap Share</span>
              </button>
              <span className="font-mono text-xs text-[#FFB347]">
                {isPlaying ? 'ACTIVE OUTPUT' : 'STANDBY'}
              </span>
            </div>
          </div>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            {/* Left 5 cols: 3D-inspired Spinning Vinyl Disc + Cover Label */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-[290px] aspect-square flex items-center justify-center">
                <motion.div
                  animate={
                    isPlaying && !prefersReducedMotion
                      ? { rotate: 360 }
                      : { rotate: 0 }
                  }
                  transition={
                    isPlaying && !prefersReducedMotion
                      ? { repeat: Infinity, duration: 9, ease: 'linear' }
                      : { duration: 0.4 }
                  }
                  className="skeuo-vinyl relative h-60 w-60 sm:h-64 sm:w-64 rounded-full flex items-center justify-center"
                >
                  <div className="h-24 w-24 overflow-hidden rounded-full border-4 border-[var(--color-graphite)] shadow-lg relative">
                    <img
                      src={track.artwork}
                      alt={`${track.album} vinyl label`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute left-1/2 top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C7CAD3] border-2 border-[var(--color-obsidian)]"
                    />
                  </div>
                </motion.div>
              </div>

              <div className="mt-5 text-center">
                <h3 className="font-display text-xl font-bold text-pearl">{track.title}</h3>
                <p className="mt-0.5 text-sm text-silver">
                  {track.artist} — {track.album}
                </p>
              </div>
            </div>

            {/* Right 7 cols: Lyrics HUD, Rotary Crossfade Knob, Physical Switches, Discovery Switcher */}
            <div className="lg:col-span-7 space-y-6">
              <div className="neu-inset rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between font-mono text-xs text-silver">
                  <span>{formatTime(elapsedSec)}</span>
                  <span className="text-[#36D6C3] uppercase tracking-wider">
                    {lyricsOn ? 'Lyrics Sync Active' : 'Waveform Mode'}
                  </span>
                  <span>{track.durationLabel}</span>
                </div>

                <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-inset)] border border-[var(--border-subtle)]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#FFB347] to-[#36D6C3] transition-all duration-300"
                    style={{ width: `${(elapsedSec / totalSec) * 100}%` }}
                  />
                </div>

                {lyricsOn ? (
                  <p className="pt-1 font-display text-base sm:text-lg font-semibold text-pearl">
                    “{track.lyrics[activeLyricIdx]}”
                  </p>
                ) : (
                  <p className="pt-1 font-mono text-xs text-silver">
                    VISUAL TRANSITIONS READY • AUTOMIX {automixOn ? 'ENGAGED' : 'BYPASSED'}
                  </p>
                )}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {/* Metallic Rotary Crossfade Dial */}
                <div className="neu-inset rounded-2xl p-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-silver">
                      Crossfade Dial
                    </p>
                    <p className="mt-1 font-mono text-lg font-bold text-[#FFB347]">
                      {crossfadeMix}%
                    </p>
                    <div className="mt-2.5 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => adjustKnob(-15)}
                        aria-label="Decrease crossfade dial"
                        className="neu-btn flex h-7 w-7 items-center justify-center rounded-lg"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => adjustKnob(15)}
                        aria-label="Increase crossfade dial"
                        className="neu-btn flex h-7 w-7 items-center justify-center rounded-lg"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div
                    role="slider"
                    tabIndex={0}
                    aria-label="Crossfade blend rotary control"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={crossfadeMix}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
                        e.preventDefault();
                        adjustKnob(10);
                      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
                        e.preventDefault();
                        adjustKnob(-10);
                      }
                    }}
                    onClick={() => adjustKnob(crossfadeMix >= 90 ? -90 : 15)}
                    className="skeuo-knob relative h-20 w-20 shrink-0 cursor-pointer rounded-full flex items-center justify-center"
                  >
                    <motion.div
                      animate={{ rotate: knobDegrees }}
                      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                      className="h-full w-full relative"
                    >
                      <span className="absolute left-1/2 top-2.5 h-3 w-1 -translate-x-1/2 rounded-full bg-[#FFB347] shadow-[0_0_6px_#FFB347]" />
                    </motion.div>
                  </div>
                </div>

                {/* Physical Rocker Toggle Switches */}
                <div className="neu-inset rounded-2xl p-5 flex flex-col justify-between gap-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 rounded-full ${
                          automixOn
                            ? 'bg-[#36D6C3] shadow-[0_0_8px_#36D6C3]'
                            : 'bg-[var(--color-graphite)]'
                        }`}
                      />
                      <span className="font-mono text-xs uppercase tracking-wider text-pearl">
                        Automix
                      </span>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={automixOn}
                      aria-label="Toggle Automix hardware switch"
                      onClick={() => setAutomixOn((v) => !v)}
                      className="neu-btn relative h-7 w-14 rounded-lg p-1"
                    >
                      <span
                        className={`block h-5 w-6 rounded transition-transform ${
                          automixOn ? 'translate-x-6 bg-[#36D6C3]' : 'translate-x-0 bg-silver'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 rounded-full ${
                          lyricsOn
                            ? 'bg-[#FFB347] shadow-[0_0_8px_#FFB347]'
                            : 'bg-[var(--color-graphite)]'
                        }`}
                      />
                      <span className="font-mono text-xs uppercase tracking-wider text-pearl">
                        Lyrics HUD
                      </span>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={lyricsOn}
                      aria-label="Toggle Lyrics HUD hardware switch"
                      onClick={() => setLyricsOn((v) => !v)}
                      className="neu-btn relative h-7 w-14 rounded-lg p-1"
                    >
                      <span
                        className={`block h-5 w-6 rounded transition-transform ${
                          lyricsOn ? 'translate-x-6 bg-[#FFB347]' : 'translate-x-0 bg-silver'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>

              {/* Tactile Transport & Discovery Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setTrackIdx((i) => (i - 1 + previewTracks.length) % previewTracks.length)
                    }
                    aria-label="Previous hardware track"
                    className="neu-btn flex h-12 w-12 items-center justify-center rounded-xl"
                  >
                    <SkipBack className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    aria-label={isPlaying ? 'Pause hardware deck' : 'Play hardware deck'}
                    className="neu-btn-dimensional flex h-12 px-6 items-center justify-center gap-2 rounded-xl text-xs font-semibold uppercase tracking-wider"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-4 w-4 fill-current" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 fill-current" />
                        <span>Play</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setTrackIdx((i) => (i + 1) % previewTracks.length)}
                    aria-label="Next hardware track"
                    className="neu-btn flex h-12 w-12 items-center justify-center rounded-xl"
                  >
                    <SkipForward className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  {previewTracks.map((t, idx) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        setTrackIdx(idx);
                        setElapsedSec(12);
                      }}
                      aria-label={`Load track ${t.title}`}
                      className={`h-9 px-3 rounded-lg font-mono text-xs transition-all ${
                        idx === trackIdx
                          ? 'neu-inset text-[#FFB347] border border-[#FFB347]/40'
                          : 'neu-btn text-silver'
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Glassmorphism Dialog demonstrating Snap Music Sharing Card */}
      <GlassDialog
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
        title="Snap Share Preview"
        subtitle="Liquid Glass translucent share card generated from current album artwork."
      >
        <div className="liquid-glass rounded-2xl p-5 flex items-center gap-4">
          <img
            src={track.artwork}
            alt={track.album}
            className="h-20 w-20 rounded-xl object-cover border border-[var(--border-subtle)] shadow-lg"
          />
          <div className="min-w-0 text-left">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#36D6C3]">
              THURSDAY MUSIC • SNAP CARD
            </span>
            <p className="mt-1 truncate font-display text-lg font-bold text-pearl">
              {track.title}
            </p>
            <p className="truncate text-xs text-silver">
              {track.artist} — {track.album}
            </p>
          </div>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-silver">
          In the Android app, sharing creates a high-resolution translucent artwork card ready to drop straight into Snapchat or Messages.
        </p>
      </GlassDialog>
    </section>
  );
};
