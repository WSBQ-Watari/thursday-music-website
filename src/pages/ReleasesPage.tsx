import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, ExternalLink, PackageOpen } from 'lucide-react';
import { useReleaseInfo } from '../hooks/useReleaseInfo';
import { desktopReleaseInfo, releaseConfig } from '../config/release';

export const ReleasesPage: React.FC = () => {
  const { release, isLoadingRelease, releaseError } = useReleaseInfo();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const githubRepoUrl = releaseConfig.githubRepo
    ? `https://github.com/${releaseConfig.githubRepo}`
    : null;

  return (
    <main id="main-content" className="pt-8 sm:pt-12 pb-16 sm:pb-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 min-w-0">
        <Link
          to="/"
          className="neu-btn inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-silver"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

        <header className="mt-8 pb-8 border-b border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#9CB2FF]">
              Changelog &amp; Builds
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-pearl">
              Releases
            </h1>
            <p className="mt-2 text-sm text-silver">
              Official Thursday Music Android builds (arm64 &amp; 32-bit legacy), Desktop downloads, and SHA-256 checksums.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {githubRepoUrl && (
              <a
                href={githubRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="neu-btn inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-medium"
              >
                <span>GitHub Repo</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            <Link
              to="/download/latest"
              className="neu-btn-dimensional inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Latest Build</span>
            </Link>
          </div>
        </header>

        <div className="mt-10 space-y-6">
          {isLoadingRelease && (
            <div className="neu-inset rounded-2xl p-6 text-sm text-silver">
              Checking official release feed…
            </div>
          )}

          {releaseError && (
            <div className="neu-inset rounded-2xl p-6 text-sm text-[#FF5C8A]">
              {releaseError}
            </div>
          )}

          {!isLoadingRelease && release.history.length === 0 ? (
            <div className="neu-raised rounded-3xl p-10 text-center space-y-3">
              <div className="mx-auto neu-inset flex h-12 w-12 items-center justify-center rounded-2xl text-[#36D6C3]">
                <PackageOpen className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-bold text-pearl">
                No releases published yet
              </h2>
              <p className="mx-auto max-w-md text-xs sm:text-sm leading-relaxed text-silver">
                Official release history and APK download links will appear here once configured in{' '}
                <code className="rounded bg-[var(--bg-base)] px-1.5 py-0.5 font-mono text-[11px] text-[#36D6C3]">
                  src/config/release.ts
                </code>
                .
              </p>
            </div>
          ) : (
            release.history.map((item) => {
              const itemGithubUrl =
                item.releasePageUrl && item.releasePageUrl.startsWith('https://')
                  ? item.releasePageUrl
                  : githubRepoUrl
                    ? `${githubRepoUrl}/releases/tag/${item.version}`
                    : null;
              const itemSha256 = item.sha256 ?? (item.isLatest ? release.sha256 : null);

              return (
                <article
                  key={item.version}
                  className="neu-raised rounded-3xl p-6 sm:p-7 space-y-4 text-left"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="font-mono text-lg font-semibold text-pearl">
                        Android {item.version}
                      </h2>
                      {item.versionCode !== null && item.versionCode !== undefined && (
                        <span className="neu-inset rounded-full px-2.5 py-0.5 font-mono text-[10px] text-silver">
                          Code {item.versionCode}
                        </span>
                      )}
                      {item.isLatest ? (
                        <span className="neu-inset rounded-full px-3 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#5EEAD4]">
                          Latest
                        </span>
                      ) : (
                        <span className="neu-inset rounded-full px-3 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-silver">
                          Previous
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3 text-xs text-silver">
                      <span>{item.releaseDate}</span>
                      {item.fileSize && !item.variants?.length && (
                        <span className="font-mono">• {item.fileSize}</span>
                      )}
                    </div>
                  </div>

                  {/* Multi-variant Android builds (arm64 latest + 32-bit legacy) */}
                  {item.variants && item.variants.length > 0 && (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {item.variants.map((variant) => (
                        <div
                          key={variant.id}
                          className="neu-inset rounded-2xl p-4 flex flex-col justify-between gap-3"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-pearl">
                                {variant.label}
                              </span>
                              <span className="rounded-full bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--color-accent)]">
                                {variant.badge}
                              </span>
                            </div>
                            <p className="font-mono text-[11px] text-silver">
                              {variant.version}
                              {variant.versionCode !== null ? ` · Code ${variant.versionCode}` : ''}
                              {' · '}
                              {variant.fileSize}
                            </p>
                            <p className="text-[11px] text-silver leading-relaxed">
                              {variant.androidRange}
                            </p>
                          </div>

                          <div className="space-y-2">
                            <a
                              href={variant.downloadUrl}
                              download={variant.fileName}
                              rel="noopener noreferrer"
                              className={
                                variant.id === 'modern'
                                  ? 'neu-btn-dimensional inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-semibold'
                                  : 'neu-btn inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-pearl'
                              }
                            >
                              <Download className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>
                                Download {variant.version} ({variant.fileSize})
                              </span>
                            </a>
                            <div className="font-mono text-[10px] text-silver break-all">
                              <span className="text-pearl/80 font-semibold">SHA-256: </span>
                              {variant.sha256}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {item.changelog.length > 0 && (
                    <ul className="neu-inset rounded-2xl p-4 space-y-2 text-sm text-silver">
                      {item.changelog.map((line, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9CB2FF]" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {!item.variants?.length && itemSha256 && (
                    <div className="neu-inset rounded-xl px-3.5 py-2.5 font-mono text-[11px] text-silver break-all">
                      <span className="text-pearl/80 font-semibold">SHA-256: </span>
                      {itemSha256}
                    </div>
                  )}

                  <div className="pt-1 flex flex-wrap gap-3">
                    {!item.variants?.length && item.apkUrl && (
                      <a
                        href={encodeURI(item.apkUrl)}
                        download={`Thursday-Music-${item.version}.apk`}
                        rel="noopener noreferrer"
                        className="neu-btn inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Download APK ({item.fileSize ?? '42.8 MB'})</span>
                      </a>
                    )}
                    {itemGithubUrl && (
                      <a
                        href={itemGithubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="neu-btn inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium"
                      >
                        <span>GitHub Release ({item.version})</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })
          )}

          {/* Desktop Builds */}
          <article className="neu-raised rounded-3xl p-6 sm:p-7 space-y-4 text-left">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <h2 className="font-mono text-lg font-semibold text-pearl">
                  Desktop {desktopReleaseInfo.version}
                </h2>
                <p className="text-xs text-silver">{desktopReleaseInfo.engineSummary}</p>
              </div>
              <a
                href={desktopReleaseInfo.sourceWebsiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="neu-btn inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium"
              >
                <span>desktop-thursdaymusic.vercel.app</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {desktopReleaseInfo.platforms.flatMap((group) =>
                group.artifacts.map((artifact) => (
                  <a
                    key={artifact.id}
                    href={artifact.downloadUrl}
                    download={artifact.fileName}
                    className="neu-inset flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left transition hover:border-[var(--color-accent)]/50"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-pearl truncate">
                        {group.label} · {artifact.label}
                      </div>
                      <div className="font-mono text-[10px] text-silver truncate">
                        {artifact.detail} · {artifact.fileSize}
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold text-[var(--color-accent)]">
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{artifact.format}</span>
                    </span>
                  </a>
                ))
              )}
            </div>
          </article>
        </div>
      </div>
    </main>
  );
};
