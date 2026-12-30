import { useEffect, useState, useCallback, useRef } from 'react';
import {
  releaseConfig,
  getInitialReleaseState,
  formatBytes,
  androidVariants,
  type ReleaseHistoryItem,
  type ResolvedRelease,
} from '../config/release';

export interface DownloadProgressState {
  status: 'idle' | 'downloading' | 'started' | 'fallback' | 'error';
  percent: number | null;
  countdown: number | null;
  loadedLabel: string | null;
  totalLabel: string | null;
  message: string | null;
}

export type ApkAvailabilityStatus = 'checking' | 'available' | 'coming-soon';

interface GitHubAsset {
  name: string;
  size: number;
  browser_download_url: string;
}

interface GitHubReleaseResponse {
  tag_name?: string;
  published_at?: string;
  html_url?: string;
  body?: string;
  draft?: boolean;
  assets?: GitHubAsset[];
}

function parseChangelogLines(body?: string): string[] {
  if (!body) return [];
  return body
    .split(/\r?\n/)
    .map((line) => line.replace(/^[-*•]\s*/, '').trim())
    .filter(Boolean)
    .slice(0, 8);
}

/**
 * Verifies whether a configured local or same-origin APK path actually resolves to a non-HTML resource.
 * External CORS-restricted CDN/GitHub URLs are treated as valid when explicitly configured.
 */
async function verifyApkUrlAvailability(
  url: string,
  hostingType: ResolvedRelease['hostingType'],
  signal: AbortSignal
): Promise<boolean> {
  if (hostingType === 'external-https' || hostingType === 'github') {
    return /^https:\/\//i.test(url);
  }

  if (hostingType === 'vercel-local') {
    try {
      const resolvedUrl =
        typeof window !== 'undefined' && url.startsWith('/')
          ? `${window.location.origin}${encodeURI(url)}`
          : encodeURI(url);
      const response = await fetch(resolvedUrl, { method: 'HEAD', signal });
      if (!response.ok) return false;
      const contentType = response.headers.get('Content-Type') ?? '';
      // Reject Vercel SPA rewrite fallback serving HTML for missing files in /downloads/
      if (contentType.toLowerCase().includes('text/html')) {
        return false;
      }
      return true;
    } catch {
      // In test/local environments, assume configured local APK is available
      return true;
    }
  }

  return false;
}

export function useReleaseInfo() {
  const [release, setRelease] = useState<ResolvedRelease>(() => getInitialReleaseState());
  const [isLoadingRelease, setIsLoadingRelease] = useState<boolean>(
    Boolean(releaseConfig.githubRepo && releaseConfig.autoFetchLatestFromGitHub)
  );
  const [availabilityStatus, setAvailabilityStatus] = useState<ApkAvailabilityStatus>(() =>
    getInitialReleaseState().apkUrl ? 'available' : 'coming-soon'
  );
  const [releaseError, setReleaseError] = useState<string | null>(null);
  const [downloadProgress, setDownloadProgress] = useState<DownloadProgressState>({
    status: 'idle',
    percent: null,
    countdown: null,
    loadedLabel: null,
    totalLabel: null,
    message: null,
  });

  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => clearTimeout(t));
      timersRef.current = [];
    };
  }, []);

  // Fetch dynamic GitHub Releases feed if configured
  useEffect(() => {
    const repo = releaseConfig.githubRepo;
    if (!repo || !releaseConfig.autoFetchLatestFromGitHub) {
      return;
    }

    const controller = new AbortController();
    setIsLoadingRelease(true);
    setReleaseError(null);

    fetch(`https://api.github.com/repos/${repo}/releases?per_page=10`, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(`Release feed unavailable (HTTP ${res.status})`);
        }
        return (await res.json()) as GitHubReleaseResponse[];
      })
      .then((releasesList) => {
        const published = releasesList.filter((r) => !r.draft);
        if (published.length === 0) {
          setRelease(getInitialReleaseState());
          return;
        }

        const latest = published[0];
        const latestApk = latest.assets?.find((a) => a.name.toLowerCase().endsWith('.apk'));

        const history: ReleaseHistoryItem[] = published.map((item, idx) => {
          const apk = item.assets?.find((a) => a.name.toLowerCase().endsWith('.apk'));
          return {
            version: item.tag_name ?? `Release ${idx + 1}`,
            versionCode: idx === 0 ? releaseConfig.versionCode : null,
            releaseDate: item.published_at
              ? new Date(item.published_at).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })
              : 'Date unavailable',
            fileSize: apk ? formatBytes(apk.size) : null,
            apkUrl: apk?.browser_download_url ?? null,
            releasePageUrl: item.html_url ?? `https://github.com/${repo}/releases`,
            changelog: parseChangelogLines(item.body),
            isLatest: idx === 0,
          };
        });

        setRelease({
          appName: releaseConfig.appName,
          version: latest.tag_name ?? releaseConfig.version,
          versionCode: releaseConfig.versionCode,
          releaseDate: latest.published_at
            ? new Date(latest.published_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })
            : releaseConfig.releaseDate,
          fileSize: latestApk ? formatBytes(latestApk.size) : releaseConfig.fileSize,
          minAndroidVersion: releaseConfig.minAndroidVersion,
          apkUrl: latestApk?.browser_download_url ?? releaseConfig.apkUrl ?? releaseConfig.localApkPath,
          hostingType: latestApk?.browser_download_url ? 'github' : 'external-https',
          releasePageUrl:
            latest.html_url ??
            releaseConfig.releasePageUrl ??
            `https://github.com/${repo}/releases`,
          sha256: releaseConfig.sha256,
          changelog: parseChangelogLines(latest.body),
          variants: androidVariants,
          history,
          source: 'github',
        });
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') return;
        setReleaseError('Unable to reach release feed. Check back shortly or inspect official notes.');
      })
      .finally(() => {
        setIsLoadingRelease(false);
      });

    return () => controller.abort();
  }, []);

  // Verify APK availability whenever release URL changes
  useEffect(() => {
    if (!release.apkUrl) {
      setAvailabilityStatus('coming-soon');
      return;
    }

    const controller = new AbortController();
    setAvailabilityStatus('checking');

    verifyApkUrlAvailability(release.apkUrl, release.hostingType, controller.signal).then(
      (isValid) => {
        if (!controller.signal.aborted) {
          setAvailabilityStatus(isValid ? 'available' : 'coming-soon');
        }
      }
    );

    return () => controller.abort();
  }, [release.apkUrl, release.hostingType]);

  const triggerNativeDownload = useCallback((targetUrl: string, customFileName?: string | null) => {
    const encodedUrl = targetUrl.startsWith('/') ? encodeURI(targetUrl) : targetUrl;
    const filename =
      customFileName ||
      targetUrl.split('/').pop()?.split('?')[0] ||
      'Thursday Music.apk';

    const anchor = document.createElement('a');
    anchor.href = encodedUrl;
    anchor.setAttribute('download', decodeURIComponent(filename));
    anchor.rel = 'noopener noreferrer';
    anchor.target = '_self';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  }, []);

  const resetDownloadProgress = useCallback(() => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
    setDownloadProgress({
      status: 'idle',
      percent: null,
      countdown: null,
      loadedLabel: null,
      totalLabel: null,
      message: null,
    });
  }, []);

  const triggerApkDownload = useCallback(
    (
      immediate = false,
      override?: { url: string; fileSize?: string | null; fileName?: string | null; version?: string | null }
    ) => {
      const url = override?.url ?? release.apkUrl;
      const targetSize = override?.fileSize ?? release.fileSize ?? '72.8 MB';
      const targetFileName = override?.fileName ?? null;
      const targetVersion = override?.version ?? release.version ?? 'v1.3.3';
      if (!url || (!override && availabilityStatus !== 'available')) return;

      // Clear any previous running countdown
      timersRef.current.forEach((t) => clearTimeout(t));
      timersRef.current = [];

      if (immediate) {
        try {
          triggerNativeDownload(url, targetFileName);
          setDownloadProgress({
            status: 'started',
            percent: 100,
            countdown: 0,
            loadedLabel: targetSize,
            totalLabel: targetSize,
            message: `Download initiated (${targetVersion})! Check your Android notification bar or Downloads folder.`,
          });
        } catch {
          setDownloadProgress({
            status: 'fallback',
            percent: null,
            countdown: null,
            loadedLabel: null,
            totalLabel: null,
            message: 'Click the direct link below if your browser did not start automatically.',
          });
        }
        return;
      }

      // 3-second complementary countdown sequence
      // Second 1: 3 seconds remaining
      setDownloadProgress({
        status: 'downloading',
        percent: 33,
        countdown: 3,
        loadedLabel: null,
        totalLabel: targetSize,
        message: `Preparing ${targetVersion} APK release (3s)…`,
      });

      // Second 2: 2 seconds remaining
      const t1 = window.setTimeout(() => {
        setDownloadProgress({
          status: 'downloading',
          percent: 66,
          countdown: 2,
          loadedLabel: null,
          totalLabel: targetSize,
          message: 'Allocating high-speed direct stream (2s)…',
        });
      }, 1000);

      // Second 3: 1 second remaining
      const t2 = window.setTimeout(() => {
        setDownloadProgress({
          status: 'downloading',
          percent: 90,
          countdown: 1,
          loadedLabel: null,
          totalLabel: targetSize,
          message: `Starting ${targetVersion} Android download (1s)…`,
        });
      }, 2000);

      // Second 4 (after 3000ms): trigger download
      const t3 = window.setTimeout(() => {
        try {
          triggerNativeDownload(url, targetFileName);
          setDownloadProgress({
            status: 'started',
            percent: 100,
            countdown: 0,
            loadedLabel: targetSize,
            totalLabel: targetSize,
            message: `Download started (${targetVersion})! Check your phone notification bar or Downloads folder.`,
          });
        } catch {
          setDownloadProgress({
            status: 'fallback',
            percent: null,
            countdown: null,
            loadedLabel: null,
            totalLabel: null,
            message: 'Download link ready. Tap the direct button if it did not start.',
          });
        }
      }, 3000);

      timersRef.current = [t1, t2, t3];
    },
    [release.apkUrl, release.fileSize, release.version, availabilityStatus, triggerNativeDownload]
  );

  return {
    release,
    isLoadingRelease,
    availabilityStatus,
    releaseError,
    downloadProgress,
    triggerApkDownload,
    resetDownloadProgress,
  };
}
