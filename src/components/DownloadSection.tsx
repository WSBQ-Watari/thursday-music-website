import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  ExternalLink,
  Loader2,
  Monitor,
  Smartphone,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { siteConfig } from '../config/site';
import {
  androidVariants,
  desktopReleaseInfo,
  releaseConfig,
  type AndroidVariantId,
} from '../config/release';
import { useReleaseInfo } from '../hooks/useReleaseInfo';
import { useDesktopPlatform } from '../hooks/useDesktopPlatform';
import { getAndroidVariantById, useAndroidVariant } from '../hooks/useAndroidVariant';

interface DownloadSectionProps {
  isLatestRoute?: boolean;
  compactHomeMode?: boolean;
}

export const DownloadSection: React.FC<DownloadSectionProps> = ({
  isLatestRoute = false,
  compactHomeMode = false,
}) => {
  const location = useLocation();
  const queryVariantParam = new URLSearchParams(location.search).get('variant');
  const queryVariant: AndroidVariantId | undefined =
    queryVariantParam === 'legacy' || queryVariantParam === 'modern'
      ? queryVariantParam
      : undefined;

  const {
    release,
    availabilityStatus,
    releaseError,
    downloadProgress,
    triggerApkDownload,
    resetDownloadProgress,
  } = useReleaseInfo();

  const {
    selectedVariantId,
    setSelectedVariantId,
    activeVariant,
    alternateVariant,
    variants,
  } = useAndroidVariant(queryVariant);

  const { selectedOs, setSelectedOs, activeGroup } = useDesktopPlatform();
  const [copiedCommand, setCopiedCommand] = useState(false);

  const autoTriggeredRef = useRef(false);
  const isAvailable = availabilityStatus === 'available' && Boolean(activeVariant.downloadUrl);

  useEffect(() => {
    if (queryVariant && queryVariant !== selectedVariantId) {
      setSelectedVariantId(queryVariant);
    }
  }, [queryVariant, selectedVariantId, setSelectedVariantId]);

  useEffect(() => {
    if (isLatestRoute && isAvailable && !autoTriggeredRef.current) {
      autoTriggeredRef.current = true;
      const target = queryVariant ? getAndroidVariantById(queryVariant) : activeVariant;
      void triggerApkDownload(false, {
        url: target.downloadUrl,
        fileSize: target.fileSize,
        fileName: target.fileName,
        version: target.version,
      });
    }
  }, [isLatestRoute, isAvailable, queryVariant, activeVariant, triggerApkDownload]);

  const handleSelectVariant = (id: AndroidVariantId) => {
    if (id === selectedVariantId) return;
    resetDownloadProgress();
    setSelectedVariantId(id);
  };

  const handleCopyTip = async () => {
    try {
      await navigator.clipboard.writeText(activeGroup.tipCommand);
      setCopiedCommand(true);
      window.setTimeout(() => setCopiedCommand(false), 1800);
    } catch {
      // Clipboard blocked in restricted browser contexts
    }
  };

  const HeadingTag = compactHomeMode ? 'h2' : 'h1';
  const modernVariant = androidVariants[0];
  const legacyVariant = androidVariants[1];
  const githubReleaseUrl = releaseConfig.githubRepo
    ? `https://github.com/${releaseConfig.githubRepo}/releases/tag/${release.version ?? 'v1.3.3'}`
    : siteConfig.links.githubUrl;

  const triggerActiveVariantDownload = (immediate = false) => {
    triggerApkDownload(immediate, {
      url: activeVariant.downloadUrl,
      fileSize: activeVariant.fileSize,
      fileName: activeVariant.fileName,
      version: activeVariant.version,
    });
  };

  return (
    <section
      id="download"
      aria-labelledby="download-heading"
      className={
        compactHomeMode
          ? 'py-20 sm:py-28 bg-[var(--bg-base)] border-b border-[var(--border-subtle)]'
          : 'py-8 sm:py-12'
      }
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
        <div className="max-w-2xl text-left space-y-2.5">
          <HeadingTag
            id="download-heading"
            className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-pearl"
          >
            {isLatestRoute
              ? `Download ${release.appName}.`
              : `Get Thursday Music ${release.version ?? 'v1.3.3'}.`}
          </HeadingTag>
          <p className="text-sm sm:text-base text-silver">
            Two Android builds — {modernVariant.version} for Android 10–18 / Latest ({modernVariant.fileSize}) &amp; {legacyVariant.version} 32-bit for older Android 7–9/10 ({legacyVariant.fileSize}) — plus Desktop PC ({desktopReleaseInfo.version}).
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 items-stretch">
          {/* Primary Android APK Release Panel (arm64 latest vs 32-bit older phones) */}
          <div className="md:col-span-6 min-w-0 surface-card rounded-2xl p-5 sm:p-6 lg:p-8 flex flex-col justify-between gap-5 text-left">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="font-mono text-[11px] text-[var(--color-accent)] uppercase tracking-wider">
                  {isLatestRoute ? 'Latest Release · Android' : 'Official Release · Android'}
                </span>
                <h3 className="font-display text-2xl font-bold text-pearl">
                  Thursday Music for Android
                </h3>
                <p className="text-xs sm:text-sm text-silver">
                  {activeVariant.version}
                  {activeVariant.versionCode !== null ? ` (Build ${activeVariant.versionCode})` : ''}
                  {' · '}
                  {activeVariant.fileSize} · {activeVariant.arch}
                </p>
              </div>
              <Smartphone className="h-6 w-6 text-silver shrink-0" aria-hidden="true" />
            </div>

            {/* Android Variant Tabs */}
            <div
              role="tablist"
              aria-label="Android Architecture & Version"
              className="neu-inset grid grid-cols-2 gap-1 rounded-full p-1"
            >
              {variants.map((variant) => {
                const active = variant.id === selectedVariantId;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectVariant(variant.id)}
                    className={`rounded-full px-3 py-2 sm:py-1.5 text-xs font-semibold transition cursor-pointer min-h-[36px] truncate ${
                      active
                        ? 'bg-[var(--bg-surface)] text-pearl shadow-sm'
                        : 'text-silver hover:text-pearl'
                    }`}
                  >
                    {variant.label}
                  </button>
                );
              })}
            </div>

            {releaseError && (
              <div role="status" className="neu-inset rounded-xl p-3 text-xs text-red-400">
                {releaseError}
              </div>
            )}

            <div className="space-y-3">
              {isAvailable ? (
                <button
                  type="button"
                  onClick={() =>
                    triggerActiveVariantDownload(downloadProgress.status === 'downloading')
                  }
                  className="btn-primary flex w-full items-center justify-between gap-3 rounded-full px-6 py-4 text-sm font-semibold cursor-pointer min-h-[52px]"
                >
                  {downloadProgress.status === 'downloading' ? (
                    <>
                      <span className="inline-flex items-center gap-2.5">
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>
                          Starting {activeVariant.version} APK in {downloadProgress.countdown ?? 3}s…
                        </span>
                      </span>
                      <span className="font-mono text-xs">{downloadProgress.percent ?? 33}%</span>
                    </>
                  ) : downloadProgress.status === 'started' ? (
                    <>
                      <span className="inline-flex items-center gap-2.5">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        <span>Download Started • Download {activeVariant.version} Again</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <span className="inline-flex items-center gap-2.5">
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>
                          Download {activeVariant.version} APK ({activeVariant.fileSize})
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              ) : (
                <Link
                  to="/download"
                  className="btn-secondary flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-semibold min-h-[52px]"
                >
                  <Clock className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                  <span>{availabilityStatus === 'checking' ? 'Verifying Build…' : 'Download APK'}</span>
                </Link>
              )}

              {downloadProgress.status === 'downloading' && (
                <div role="status" className="neu-inset rounded-xl p-4 space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-pearl">
                    <span>{downloadProgress.message}</span>
                    <span className="font-mono font-semibold text-[var(--color-accent)]">
                      {downloadProgress.countdown ?? 3}s
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-surface)]">
                    <div
                      className="h-full rounded-full bg-[var(--color-accent)] transition-all duration-300"
                      style={{ width: `${downloadProgress.percent ?? 33}%` }}
                    />
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => triggerActiveVariantDownload(true)}
                      className="text-[11px] font-medium text-[var(--color-accent)] underline cursor-pointer"
                    >
                      Skip wait &amp; download now →
                    </button>
                  </div>
                </div>
              )}

              {downloadProgress.status === 'started' && (
                <div role="status" className="neu-inset rounded-xl p-3.5 text-xs flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[var(--color-mint)] font-medium">
                    Download initiated ({activeVariant.version})! Check your Downloads folder.
                  </span>
                  <a
                    href={activeVariant.downloadUrl}
                    download={activeVariant.fileName}
                    rel="noopener noreferrer"
                    className="font-semibold text-[var(--color-accent)] underline"
                  >
                    Direct APK Link
                  </a>
                </div>
              )}

              {/* Compact compatibility note + alternate build quick-link */}
              <div className="neu-inset rounded-xl px-3.5 py-2.5 text-[11px] space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-silver">
                  <span className="font-medium text-pearl/90">{activeVariant.androidRange}</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-accent)]">
                    {activeVariant.badge}
                  </span>
                </div>
                <p className="text-silver leading-relaxed">{activeVariant.summary}</p>
                <div className="pt-1 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
                  <span className="text-silver">
                    {alternateVariant.id === 'legacy'
                      ? 'Older 32-bit phone?'
                      : 'Newer arm64 phone (Android 10+)?'}
                  </span>
                  <a
                    href={alternateVariant.downloadUrl}
                    download={alternateVariant.fileName}
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[var(--color-accent)] hover:underline"
                  >
                    <span>
                      {alternateVariant.version} ({alternateVariant.fileSize})
                    </span>
                    <Download className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 text-xs text-silver">
              <Link to="/releases" className="inline-flex items-center gap-1 font-medium hover:text-pearl transition">
                <span>Release notes &amp; SHA-256</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              {githubReleaseUrl && (
                <a
                  href={githubReleaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-silver hover:text-pearl transition"
                >
                  <span>GitHub Release ({release.version ?? 'v1.3.3'})</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Desktop Client Release Panel (Windows, macOS & Linux hosted right here) */}
          <div className="md:col-span-6 min-w-0 surface-card rounded-2xl p-5 sm:p-6 lg:p-8 flex flex-col justify-between gap-5 text-left">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="font-mono text-[11px] text-[var(--color-mint)] uppercase tracking-wider">
                  Desktop · {desktopReleaseInfo.version}
                </span>
                <h3 className="font-display text-2xl font-bold text-pearl">
                  Thursday for PC &amp; Mac
                </h3>
                <p className="text-xs sm:text-sm text-silver">
                  {activeGroup.requirement}
                </p>
              </div>
              <Monitor className="h-6 w-6 text-silver shrink-0" aria-hidden="true" />
            </div>

            {/* Platform Tabs */}
            <div
              role="tablist"
              aria-label="Desktop Operating System"
              className="neu-inset grid grid-cols-3 gap-1 rounded-full p-1"
            >
              {desktopReleaseInfo.platforms.map((platform) => {
                const active = platform.id === selectedOs;
                return (
                  <button
                    key={platform.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedOs(platform.id)}
                    className={`rounded-full px-3 py-2 sm:py-1.5 text-xs font-semibold transition cursor-pointer min-h-[36px] ${
                      active
                        ? 'bg-[var(--bg-surface)] text-pearl shadow-sm'
                        : 'text-silver hover:text-pearl'
                    }`}
                  >
                    {platform.label}
                  </button>
                );
              })}
            </div>

            {/* Direct Downloads for Selected OS */}
            <div className="space-y-2.5">
              {activeGroup.artifacts.map((artifact, idx) => {
                const isPrimary = idx === 0;
                return (
                  <a
                    key={artifact.id}
                    href={artifact.downloadUrl}
                    download={artifact.fileName}
                    className={
                      isPrimary
                        ? 'btn-primary flex w-full items-center justify-between gap-3 rounded-full px-6 py-3.5 min-h-[52px] text-left shadow-sm'
                        : 'btn-secondary flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left transition hover:border-[var(--color-accent)]/55'
                    }
                  >
                    <div className="min-w-0">
                      <div
                        className={`text-sm font-semibold break-words ${
                          isPrimary ? '' : 'text-pearl'
                        }`}
                      >
                        {artifact.label}
                      </div>
                      <div
                        className={`font-mono text-[11px] break-words ${
                          isPrimary ? 'opacity-75' : 'text-silver'
                        }`}
                      >
                        {artifact.detail} ·{' '}
                        <span className={isPrimary ? 'font-medium' : 'text-pearl/85'}>
                          {artifact.fileSize}
                        </span>
                      </div>
                    </div>
                    <span
                      className={
                        isPrimary
                          ? 'inline-flex shrink-0 items-center gap-1.5 rounded-full bg-current/10 px-3 py-1 font-mono text-xs font-semibold'
                          : 'inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[var(--color-accent)]/15 px-2.5 py-1 font-mono text-xs font-semibold text-[var(--color-accent)]'
                      }
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{artifact.format}</span>
                    </span>
                  </a>
                );
              })}
            </div>

            <div className="neu-inset min-w-0 w-full overflow-hidden rounded-xl px-3.5 py-2.5 text-[11px] space-y-1">
              <div className="flex items-center justify-between gap-2 text-silver">
                <span>{activeGroup.tipLabel}</span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyTip}
                    className="inline-flex items-center gap-1 text-silver hover:text-pearl cursor-pointer transition"
                  >
                    {copiedCommand ? (
                      <>
                        <Check className="h-3 w-3 text-[var(--color-mint)]" aria-hidden="true" />
                        <span className="text-[var(--color-mint)]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                  <a
                    href={desktopReleaseInfo.sourceWebsiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--color-accent)] hover:underline"
                  >
                    <span>Desktop Site</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
              <code className="block truncate font-mono text-pearl/90">
                {activeGroup.tipCommand}
              </code>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
