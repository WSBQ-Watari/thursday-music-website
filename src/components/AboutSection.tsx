import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AudioWaveform,
  ExternalLink,
  Mail,
  MessageCircle,
  Monitor,
  Moon,
  Radio,
  Repeat,
  Shuffle,
  Sparkles,
  Sun,
  User,
} from 'lucide-react';
import { entranceTransition } from '../config/motion';
import { siteConfig } from '../config/site';
import { useTheme } from '../context/ThemeContext';
import { ScallopBadge } from './ScallopBadge';

const DEMO_LYRICS = [
  "Latt'aa koi kichh da kichh le",
  "Mainu trust aa neeli chhat 'che",
  'Saade kam kaale',
  "Teri'aa gal'an de utte laali'an",
];

type QueueMode = 'shuffle' | 'repeat' | 'radio';

export const AboutSection: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [activeLyric, setActiveLyric] = useState(1);
  const [hapticsOn, setHapticsOn] = useState(true);
  const [queueMode, setQueueMode] = useState<QueueMode>('shuffle');

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveLyric((prev) => (prev + 1) % DEMO_LYRICS.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="highlights"
      aria-labelledby="highlights-heading"
      className="relative py-24 sm:py-28 bg-[var(--bg-base)] border-t border-[var(--border-subtle)] transition-colors duration-300"
    >
      <div id="about" className="scroll-mt-20" aria-hidden="true" />
      <div id="features" className="scroll-mt-20" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={entranceTransition()}
          className="text-center max-w-2xl mx-auto space-y-3"
        >
          <span className="inline-flex items-center gap-2 rounded-full liquid-glass px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9CB2FF]">
            New in Version 1.3
          </span>
          <h2
            id="highlights-heading"
            className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-pearl"
          >
            Built with soul. Upgraded everywhere.
          </h2>
          <p className="text-sm sm:text-base text-silver">
            Smoother animations, squashed UI bugs, richer studio acoustics, and now live on both Android and PC.
          </p>
        </motion.div>

        {/* Expressive Interactive Bento Grid */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Tile 1: Live Interactive Synced Lyrics & AI Hub */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={entranceTransition(0)}
            className="lg:col-span-7 relative overflow-hidden neu-raised rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -bottom-12 h-56 w-56 rounded-full bg-[#9CB2FF]/12 blur-3xl"
            />

            <div className="flex items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2 rounded-full neu-inset px-3 py-1 text-xs font-medium text-[#9CB2FF]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>AI Hub &amp; Live Lyrics</span>
              </div>
              <span className="text-[11px] text-silver">Tap any line</span>
            </div>

            {/* Interactive Karaoke Lyrics List */}
            <div className="space-y-3 py-2">
              {DEMO_LYRICS.map((line, index) => {
                const isActive = index === activeLyric;
                return (
                  <button
                    key={line}
                    type="button"
                    onClick={() => setActiveLyric(index)}
                    className={`block w-full text-left font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'text-pearl scale-[1.02] origin-left'
                        : 'text-silver/30 blur-[0.6px] hover:text-silver/70 hover:blur-none'
                    }`}
                  >
                    {line}
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs text-silver">
              <span>AI-powered lyrics, real-time tracking &amp; translations</span>
              <span className="font-semibold text-pearl">1.3 Engine</span>
            </div>
          </motion.article>

          {/* Tile 2 & 3 Stack */}
          <div className="lg:col-span-5 grid gap-5">
            {/* Tile 2: Desktop Client Launch Banner (Inspired directly by Settings.jpg) */}
            <motion.article
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={entranceTransition(0.06)}
              className="neu-raised neu-raised-interactive rounded-3xl p-6 flex items-start gap-4"
            >
              <ScallopBadge className="h-12 w-12 text-[#9CB2FF]">
                <Monitor className="h-5 w-5 text-[#090A0D]" aria-hidden="true" />
              </ScallopBadge>
              <div className="space-y-1.5 text-left">
                <div className="inline-flex items-center gap-2">
                  <span className="rounded-full bg-[#9CB2FF] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#090A0D]">
                    NEW
                  </span>
                  <span className="text-xs font-medium text-silver">Android &amp; PC</span>
                </div>
                <h3 className="font-display text-xl font-bold text-pearl">
                  Desktop Client is Out
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-silver">
                  Enjoy Thursday Music on your PC desktop alongside our lightweight 42.8 MB v1.3 Android APK.
                </p>
              </div>
            </motion.article>

            {/* Tile 3: UI Bug Fixes & Upgraded Sound */}
            <motion.article
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={entranceTransition(0.12)}
              className="neu-raised neu-raised-interactive rounded-3xl p-6 flex items-start gap-4"
            >
              <ScallopBadge className="h-12 w-12 text-[#5EEAD4]">
                <AudioWaveform className="h-5 w-5 text-[#090A0D]" aria-hidden="true" />
              </ScallopBadge>
              <div className="space-y-1.5 text-left">
                <div className="inline-flex items-center gap-2">
                  <span className="text-xs font-semibold text-[#5EEAD4]">Quality Upgraded</span>
                </div>
                <h3 className="font-display text-xl font-bold text-pearl">
                  UI Bugs Squashed &amp; Sharper Audio
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-silver">
                  Cleaner animations, Extension plugins, Thursday Wrapped 2026, and higher audio clarity across every track.
                </p>
              </div>
            </motion.article>
          </div>
        </div>

        {/* Interactive App Controls Strip (Theme, Queue Deck, Haptics) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={entranceTransition(0.16)}
          className="liquid-glass rounded-3xl p-5 sm:p-6 grid gap-5 md:grid-cols-3 items-center"
        >
          {/* Queue Modes (Shuffle / Repeat / Radio from Queue.jpg) */}
          <div className="space-y-2 text-left">
            <span className="text-[11px] font-medium uppercase tracking-wider text-silver block">
              Playback Modes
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
                  className={`flex items-center justify-center gap-1.5 rounded-2xl py-2.5 text-xs font-semibold transition cursor-pointer ${
                    queueMode === m.id
                      ? 'bg-[#9CB2FF] text-[#090A0D] shadow-sm'
                      : 'neu-inset text-silver hover:text-pearl'
                  }`}
                >
                  {m.icon}
                  <span>{m.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Theme Appearance Switch */}
          <div className="space-y-2 text-left">
            <span className="text-[11px] font-medium uppercase tracking-wider text-silver block">
              Appearance Theme
            </span>
            <div className="neu-inset grid grid-cols-2 gap-1 rounded-2xl p-1">
              <button
                type="button"
                onClick={() => setTheme('dark')}
                aria-pressed={theme === 'dark'}
                aria-label="Dark Mode"
                className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold transition cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-[#9CB2FF] text-[#090A0D]'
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
                className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold transition cursor-pointer ${
                  theme === 'light'
                    ? 'bg-[#566DF5] text-white'
                    : 'text-silver hover:text-pearl'
                }`}
              >
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Light Mode</span>
              </button>
            </div>
          </div>

          {/* Haptic Feedback Switch */}
          <div className="flex items-center justify-between gap-4 neu-inset rounded-2xl px-4 py-3">
            <div className="text-left">
              <p className="text-xs font-semibold text-pearl">Haptic Feedback</p>
              <p className="text-[11px] text-silver">
                {hapticsOn ? 'Crisp tactile feedback on' : 'Muted feedback'}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={hapticsOn}
              aria-label="Toggle personalization haptic ticks preview"
              onClick={() => setHapticsOn((v) => !v)}
              className={`h-7 w-12 rounded-full p-1 transition-colors cursor-pointer ${
                hapticsOn ? 'bg-[#9CB2FF]' : 'bg-[var(--bg-raised)]'
              }`}
            >
              <span
                className={`block h-5 w-5 rounded-full transition-transform ${
                  hapticsOn ? 'translate-x-5 bg-[#090A0D]' : 'translate-x-0 bg-silver'
                }`}
              />
            </button>
          </div>
        </motion.div>

        {/* Creator & Direct Support Studio Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={entranceTransition(0.2)}
          itemScope
          itemType="https://schema.org/Person"
          className="neu-raised rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl text-left">
              <div className="inline-flex items-center gap-2 rounded-full neu-inset px-3 py-1 text-[11px] font-medium text-[#9CB2FF]">
                <User className="h-3.5 w-3.5" aria-hidden="true" />
                <span itemProp="jobTitle">Developer &amp; Creator</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-pearl">
                Engineered by <span itemProp="name">{siteConfig.creatorName}</span>
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-silver" itemProp="description">
                Built independently by{' '}
                <strong className="text-pearl font-medium">{siteConfig.creatorName}</strong> under{' '}
                <strong className="text-[#9CB2FF] font-medium">{siteConfig.parentBrand}</strong> — crafted so listeners can simply enjoy music with zero distractions.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 w-full lg:w-auto">
              {siteConfig.links.whatsappUrl && (
                <a
                  href={siteConfig.links.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neu-btn flex sm:inline-flex items-center justify-between sm:justify-start gap-2.5 rounded-2xl px-4 py-3 text-xs font-semibold !text-[#25D366]"
                >
                  <div className="flex items-center gap-2.5">
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <div className="text-left">
                      <div className="text-[10px] text-silver font-normal">WhatsApp (Chat Only)</div>
                      <div>{siteConfig.links.whatsappDisplay}</div>
                    </div>
                  </div>
                </a>
              )}

              {siteConfig.links.instagramUrl && (
                <a
                  href={siteConfig.links.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neu-btn flex sm:inline-flex items-center justify-between sm:justify-start gap-2.5 rounded-2xl px-4 py-3 text-xs font-semibold text-pearl"
                >
                  <div className="flex items-center gap-2.5">
                    <svg className="h-4 w-4 shrink-0 text-[#9CB2FF]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                    </svg>
                    <div className="text-left">
                      <div className="text-[10px] text-silver font-normal">Instagram</div>
                      <div>{siteConfig.links.instagramHandle}</div>
                    </div>
                  </div>
                  <ExternalLink className="h-3 w-3 text-silver" aria-hidden="true" />
                </a>
              )}

              {siteConfig.links.contactEmail && (
                <a
                  href={`mailto:${siteConfig.links.contactEmail}`}
                  className="neu-btn flex sm:inline-flex items-center justify-between sm:justify-start gap-2.5 rounded-2xl px-4 py-3 text-xs font-semibold text-pearl"
                >
                  <div className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-[#5EEAD4]" aria-hidden="true" />
                    <div className="text-left">
                      <div className="text-[10px] text-silver font-normal">Support Email</div>
                      <div>{siteConfig.links.contactEmail}</div>
                    </div>
                  </div>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
