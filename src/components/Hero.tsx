import React from 'react';
import { ArrowDown, ArrowUpRight, Download, Monitor, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { desktopReleaseInfo, releaseConfig } from '../config/release';
import { useSeason } from '../context/SeasonContext';
import { useDesktopPlatform } from '../hooks/useDesktopPlatform';
import { useAndroidVariant } from '../hooks/useAndroidVariant';
import homeScreenshot from '../assets/screenshots/Home.jpg';
import nowPlayingScreenshot from '../assets/screenshots/Now playing.jpg';
import lyricsScreenshot from '../assets/screenshots/Lyrics.jpg';

export const Hero: React.FC = () => {
  const { season } = useSeason();
  const { selectedOs, setSelectedOs, activeGroup, primaryArtifact } = useDesktopPlatform();
  const { selectedVariantId, setSelectedVariantId, activeVariant, variants } =
    useAndroidVariant();

  const handleScrollToScreens = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById('experience');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const secondaryArtifacts = activeGroup.artifacts.slice(1);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-20 lg:pt-24 lg:pb-28 bg-[var(--bg-base)] border-b border-[var(--border-subtle)]"
    >
      {/* Lightweight GPU-friendly Radial Seasonal Glows (replaces heavy blur filters on mobile & tablet) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] sm:h-[520px] -z-10 transition-opacity duration-700"
        style={{
          backgroundImage: [
            'radial-gradient(45% 55% at 24% 28%, var(--aurora-left) 0%, transparent 72%)',
            'radial-gradient(50% 60% at 50% 22%, var(--aurora-center) 0%, transparent 72%)',
            'radial-gradient(45% 55% at 76% 30%, var(--aurora-right) 0%, transparent 72%)',
          ].join(', '),
        }}
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 text-center relative z-30 min-w-0">
        {/* Clean Minimal Eyebrow Pill */}
        <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-[11px] sm:text-xs font-medium text-silver">
          <span
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)] transition-colors duration-700"
            aria-hidden="true"
          />
          <span className="truncate">
            Release · Android {releaseConfig.version ?? 'v1.3.3'} &amp; v1.3.1 (32-bit) · Desktop {desktopReleaseInfo.version}
          </span>
        </div>

        {/* Crisp Architectural Display Headline */}
        <h1
          id="hero-heading"
          className="mt-6 sm:mt-7 font-display text-[36px] sm:text-5xl md:text-6xl lg:text-[68px] font-bold tracking-[-0.04em] leading-[1.06] text-pearl max-w-3xl mx-auto"
        >
          Music that feels right.
        </h1>

        {/* Confident Product Subtitle */}
        <p className="mt-4 sm:mt-5 mx-auto max-w-xl text-sm sm:text-base md:text-lg leading-relaxed text-silver px-1 sm:px-0">
          Studio-grade playback on Android and Desktop — live synced lyrics, 10-band DSP audio, and local Wi-Fi handoff without ads.
        </p>

        {/* Dual-Platform Immediate Download Actions (Android + Desktop right up top) */}
        <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-md sm:max-w-none mx-auto">
          <Link
            to={`/download/latest?variant=${activeVariant.id}`}
            className="btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full px-5 sm:px-6 py-3.5 min-h-[48px] text-sm font-semibold shadow-sm"
          >
            <Smartphone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Download {activeVariant.version} APK ({activeVariant.fileSize})
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>

          <a
            href={primaryArtifact.downloadUrl}
            download={primaryArtifact.fileName}
            aria-label={`Download Thursday Music Desktop for ${activeGroup.label} ${primaryArtifact.label} (${primaryArtifact.fileSize})`}
            className="btn-secondary w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full px-5 sm:px-6 py-3.5 min-h-[48px] text-sm font-semibold border-[var(--color-accent)]/35 hover:border-[var(--color-accent)]/70"
          >
            <Monitor className="h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
            <span>
              Download for {activeGroup.label} ({primaryArtifact.fileSize})
            </span>
            <Download className="h-4 w-4 shrink-0 text-silver" aria-hidden="true" />
          </a>
        </div>

        {/* Quick Android Build + Desktop OS Switchers + Explore Screens */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-silver">
          <div
            aria-label="Quick Android Build Selector"
            className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 p-1"
          >
            {variants.map((variant) => {
              const active = variant.id === selectedVariantId;
              return (
                <button
                  key={variant.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedVariantId(variant.id)}
                  className={`rounded-full px-3 sm:px-2.5 py-1.5 sm:py-1 text-xs sm:text-[11px] font-medium transition cursor-pointer min-h-[34px] sm:min-h-[28px] ${
                    active
                      ? 'bg-[var(--bg-raised)] text-pearl shadow-xs border border-[var(--border-subtle)]'
                      : 'text-silver hover:text-pearl'
                  }`}
                >
                  {variant.id === 'modern'
                    ? `Android 10+ (${variant.version})`
                    : `Android 7–9/10 · 32-bit (${variant.version})`}
                </button>
              );
            })}
          </div>

          <div
            aria-label="Quick Desktop OS Selector"
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 p-1"
          >
            {desktopReleaseInfo.platforms.map((platform) => {
              const active = platform.id === selectedOs;
              return (
                <button
                  key={platform.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedOs(platform.id)}
                  className={`rounded-full px-3 sm:px-2.5 py-1.5 sm:py-1 text-xs sm:text-[11px] font-medium transition cursor-pointer min-h-[34px] sm:min-h-[28px] ${
                    active
                      ? 'bg-[var(--bg-raised)] text-pearl shadow-xs border border-[var(--border-subtle)]'
                      : 'text-silver hover:text-pearl'
                  }`}
                >
                  {platform.label}
                </button>
              );
            })}
          </div>

          {secondaryArtifacts.map((alt) => (
            <a
              key={alt.id}
              href={alt.downloadUrl}
              download={alt.fileName}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 px-3 py-1.5 text-[11px] font-medium text-silver hover:text-pearl hover:border-[var(--border-strong)] transition min-h-[34px] sm:min-h-[28px]"
            >
              <span>{alt.label} ({alt.fileSize})</span>
              <Download className="h-3 w-3 shrink-0" aria-hidden="true" />
            </a>
          ))}

          <a
            href="#experience"
            onClick={handleScrollToScreens}
            className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-silver hover:text-pearl transition min-h-[34px] sm:min-h-[28px]"
          >
            <span>Explore screens</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Clean Responsive Hardware Triptych (Single phone on mobile, properly scaled triptych on tablet & desktop) */}
        <div className="mt-10 sm:mt-14 relative mx-auto max-w-4xl pt-2">
          <div className="flex items-end justify-center gap-3 sm:gap-5 lg:gap-8 [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)]">
            <div className="hidden sm:block w-[150px] md:w-[178px] lg:w-[225px] rounded-t-[28px] lg:rounded-t-[32px] phone-frame p-1.5 lg:p-2 pb-0 border-b-0 translate-y-4 opacity-85 transition-transform duration-500 hover:opacity-100 hover:translate-y-2">
              <div className="aspect-[9/17.5] w-full overflow-hidden rounded-t-[22px] lg:rounded-t-[24px] bg-black">
                <img
                  src={homeScreenshot}
                  alt="Thursday Music Home screen"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            <div
              className={`w-[224px] max-w-[74vw] sm:w-[196px] md:w-[226px] lg:w-[270px] rounded-t-[32px] lg:rounded-t-[36px] phone-frame p-2 lg:p-2.5 pb-0 border-b-0 z-10 transition-colors duration-700 ${
                season === 'newyear'
                  ? 'ring-1 ring-[var(--color-accent)]/45'
                  : 'ring-1 ring-white/15'
              }`}
            >
              <div className="aspect-[9/18] w-full overflow-hidden rounded-t-[24px] lg:rounded-t-[28px] bg-black">
                <img
                  src={nowPlayingScreenshot}
                  alt="Thursday Music Now Playing live screen"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="hidden sm:block w-[150px] md:w-[178px] lg:w-[225px] rounded-t-[28px] lg:rounded-t-[32px] phone-frame p-1.5 lg:p-2 pb-0 border-b-0 translate-y-4 opacity-85 transition-transform duration-500 hover:opacity-100 hover:translate-y-2">
              <div className="aspect-[9/17.5] w-full overflow-hidden rounded-t-[22px] lg:rounded-t-[24px] bg-black">
                <img
                  src={lyricsScreenshot}
                  alt="Thursday Music Lyrics screen preview"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
