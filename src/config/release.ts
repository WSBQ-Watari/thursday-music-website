/**
 * Central Release Configuration for Thursday Music (Android APK & Desktop Client).
 *
 * Official website: https://thursdaymusic.vercel.app/
 * Source repository: https://github.com/WSBQ-Watari/THURSDAY-MUSIC-1.3v
 * Desktop origin: https://desktop-thursdaymusic.vercel.app/
 * Routes served: /download, /download/latest, /releases
 */

export type AndroidVariantId = 'modern' | 'legacy';

export interface AndroidVariant {
  id: AndroidVariantId;
  label: string;
  shortLabel: string;
  badge: string;
  version: string;
  versionCode: number | null;
  arch: string;
  androidRange: string;
  summary: string;
  fileSize: string;
  fileName: string;
  downloadUrl: string;
  sha256: string;
  releaseDate: string;
  hostingType: 'vercel-local' | 'external-https' | 'github';
}

export interface ReleaseInstallStep {
  step: number;
  title: string;
  description: string;
}

export interface ReleaseHistoryItem {
  version: string;
  versionCode?: number | null;
  releaseDate: string;
  fileSize: string | null;
  apkUrl: string | null;
  releasePageUrl: string | null;
  changelog: string[];
  sha256?: string | null;
  variants?: AndroidVariant[];
  isLatest?: boolean;
}

export type DesktopPlatformId = 'windows' | 'macos' | 'linux';

export interface DesktopArtifact {
  id: string;
  platform: DesktopPlatformId;
  label: string;
  detail: string;
  format: string;
  fileSize: string;
  fileName: string;
  downloadUrl: string;
  sha256: string;
}

export interface DesktopPlatformGroup {
  id: DesktopPlatformId;
  label: string;
  requirement: string;
  summary: string;
  tipLabel: string;
  tipCommand: string;
  artifacts: DesktopArtifact[];
}

export interface ReleaseConfig {
  appName: string;
  officialSiteUrl: string;
  packageFormat: 'APK';
  /** GitHub repository slug in "owner/repo" format. */
  githubRepo: string | null;
  autoFetchLatestFromGitHub: boolean;
  /** Local Vercel-hosted APK path relative to public/ */
  localApkPath: string | null;
  /** Optional direct external HTTPS URL to the official latest .apk binary */
  apkUrl: string | null;
  /** Official release landing page URL */
  releasePageUrl: string | null;
  version: string | null;
  versionCode: number | null;
  releaseDate: string | null;
  fileSize: string | null;
  minAndroidVersion: string | null;
  sha256: string | null;
  changelog: string[];
  installSteps: ReleaseInstallStep[];
}

export const androidVariants: AndroidVariant[] = [
  {
    id: 'modern',
    label: 'Android 10+ · arm64',
    shortLabel: '10–18 / Latest',
    badge: 'Recommended',
    version: 'v1.3.3',
    versionCode: 177,
    arch: 'Universal (incl. arm64-v8a)',
    androidRange: 'Android 10–18 / Latest · arm64 (min Android 8.0+)',
    summary:
      'Latest v1.3.3 with JioSaavn 320 kbps & FLAC audio, 17 synced lyrics providers, DJ Automix, Shazam fix, and Liquid Glass UI.',
    fileSize: '72.8 MB',
    fileName: 'ThursdayMusic-v1.3.3-universal.apk',
    downloadUrl:
      'https://github.com/WSBQ-Watari/THURSDAY-MUSIC-1.3v/releases/download/v1.3.3/ThursdayMusic-v1.3.3-universal.apk',
    sha256: '48EE042143C2CA635A0D89F9E4DA4A1CC964BB78A2EF39129F1D9280817DE92E',
    releaseDate: 'December 30, 2026',
    hostingType: 'github',
  },
  {
    id: 'legacy',
    label: 'Android 7–9/10 · 32-bit',
    shortLabel: '7–9 / 10 (32-bit)',
    badge: 'Older Phones',
    version: 'v1.3.1',
    versionCode: null,
    arch: '32-bit legacy',
    androidRange: 'Android 7, 8, 9 & older Android 10 (32-bit)',
    summary:
      'Dedicated lighter v1.3.1 build for older 32-bit phones running Android 7, 8, 9, or 32-bit Android 10.',
    fileSize: '40.7 MB',
    fileName: 'ThursdayMusic-V-1.3.1-android-7.8.9.apk',
    downloadUrl:
      'https://github.com/WSBQ-Watari/THURSDAY-MUSIC-1.3v/releases/download/v1.3.3/ThursdayMusic-V-1.3.1-android-7.8.9.apk',
    sha256: '36D65A98F9605B38ABC9644F78ADA609BD1CC5169E7C70CA74CDFC2B26631922',
    releaseDate: 'December 30, 2026',
    hostingType: 'github',
  },
];

export const archivedAndroidReleases: ReleaseHistoryItem[] = [
  {
    version: 'v1.3',
    versionCode: 173,
    releaseDate: 'December 25, 2026',
    fileSize: '42.8 MB',
    apkUrl: '/downloads/v1.3.apk',
    releasePageUrl: 'https://github.com/WSBQ-Watari/THURSDAY-MUSIC-1.3v/releases/tag/v1.3',
    sha256: '1B19E62DB5A9C8F847F71D0078A91729F7660317837E7639DAEB2F4FBBA8BFE6',
    changelog: [
      'Official Thursday Music v1.3 release for Android (arm64-v8a GMS) & Desktop PC.',
      'Fixed UI layout, responsiveness, and visual polish bugs across screens.',
      'Upgraded audio clarity, native Rust DSP equalizer, and USB DAC output.',
      'Added multi-provider synced lyrics, Thursday Connect Wi-Fi handoff, and offline caching.',
    ],
    isLatest: false,
  },
];

export const releaseConfig: ReleaseConfig = {
  appName: 'Thursday Music',
  officialSiteUrl: 'https://thursdaymusic.vercel.app',
  packageFormat: 'APK',
  githubRepo: 'WSBQ-Watari/THURSDAY-MUSIC-1.3v',
  autoFetchLatestFromGitHub: false,
  localApkPath: null,
  apkUrl:
    'https://github.com/WSBQ-Watari/THURSDAY-MUSIC-1.3v/releases/download/v1.3.3/ThursdayMusic-v1.3.3-universal.apk',
  releasePageUrl: '/releases',
  version: 'v1.3.3',
  versionCode: 177,
  releaseDate: 'December 30, 2026',
  fileSize: '72.8 MB',
  minAndroidVersion: 'Android 10–18 / Latest (v1.3.3 arm64, min 8.0+) & Android 7–9/10 32-bit (v1.3.1)',
  sha256: '48EE042143C2CA635A0D89F9E4DA4A1CC964BB78A2EF39129F1D9280817DE92E',
  changelog: [
    'Higher default audio quality: JioSaavn AAC 320 kbps & Monochrome lossless FLAC (Wi-Fi & cellular).',
    'Louder, cleaner output with updated LoudnessNormalizer, Dolby Atmos, Spatial Audio, and float/24/32-bit EQ + USB DAC float support.',
    'DJ Automix & crossfade curves (BASS_SWAP / HOLD_OUTGOING) with headroom trim and Repeat cycle fix.',
    'TrackMatcher fix to prevent audio/video song mismatch, YouTube chunked streaming, and 403/410 recovery.',
    'Fixed Shazam music recognition and added 8 keyless LastWave lyrics providers (17 total + AUTO picker) with romanization & spring animations.',
    'Apple Music Inspired player enabled by default with animated covers, Liquid Glass floating navigation bar, Electric Violet theme, and real-time music haptics.',
    'In-app update popup with direct download & install; separate v1.3.1 build provided for older 32-bit Android 7–9/10 phones.',
  ],
  installSteps: [
    {
      step: 1,
      title: 'Pick Your Android Build',
      description:
        'Choose v1.3.3 (72.8 MB) for newer arm64 phones (Android 10–18 / Latest), or v1.3.1 (40.7 MB) for older 32-bit phones (Android 7–9 / 10).',
    },
    {
      step: 2,
      title: 'Allow Unknown Sources',
      description:
        'When Android prompts during sideloading, open Settings and enable "Allow from this source" for your browser or file manager.',
    },
    {
      step: 3,
      title: 'Open & Install',
      description:
        'Open the downloaded APK in your Downloads folder and tap Install.',
    },
  ],
};

export const desktopReleaseInfo = {
  version: 'v1.0.2',
  releaseDate: 'December 30, 2026',
  engineSummary: 'Windows v1.0.2 MSI · Cross-platform macOS & Linux v1.0.0 · Thursday Connect LAN Sync',
  sourceWebsiteUrl: 'https://desktop-thursdaymusic.vercel.app',
  platforms: [
    {
      id: 'windows',
      label: 'Windows',
      requirement: 'Win 10 / 11 · x64 (v1.0.2)',
      summary: 'Official Windows x64 Installer (.msi) for v1.0.2.',
      tipLabel: 'Install v1.0.2 (.msi):',
      tipCommand: 'Run THURSDAY_MUSIC_1.0.2_x64_en-US.msi',
      artifacts: [
        {
          id: 'win-x64-msi',
          platform: 'windows',
          label: 'Windows x64 Installer (v1.0.2)',
          detail: 'v1.0.2 · Official MSI Setup',
          format: '.msi',
          fileSize: '17.7 MB',
          fileName: 'THURSDAY_MUSIC_1.0.2_x64_en-US.msi',
          downloadUrl: '/downloads/THURSDAY_MUSIC_1.0.2_x64_en-US.msi',
          sha256: '78116B0D2F51840EC73D9411686FD673E933D1DBD628CBE19E8B7EF704D6A806',
        },
      ],
    },
    {
      id: 'macos',
      label: 'macOS',
      requirement: 'macOS 12+ · Apple Silicon & Intel',
      summary: 'Includes MacBook Notch player, Menu Bar mini player, and bundled yt-dlp, ffmpeg & qjs.',
      tipLabel: 'Gatekeeper (unsigned build):',
      tipCommand: 'xattr -cr "/Applications/Thursday Music.app"',
      artifacts: [
        {
          id: 'mac-arm64',
          platform: 'macos',
          label: 'Apple Silicon (M1–M4)',
          detail: 'darwin/arm64 · .app archive',
          format: '.zip',
          fileSize: '31.0 MB',
          fileName: 'thursday-music-1.0.0-darwin-arm64.zip',
          downloadUrl: '/downloads/thursday-music-1.0.0-darwin-arm64.zip',
          sha256: '28305734A2B2DDC40EB91F0536A10F2854B9CE8F6F3E395C203D455786CECBD1',
        },
        {
          id: 'mac-amd64',
          platform: 'macos',
          label: 'Intel Mac',
          detail: 'darwin/amd64 · .app archive',
          format: '.zip',
          fileSize: '11.4 MB',
          fileName: 'thursday-music-1.0.0-darwin-amd64.zip',
          downloadUrl: '/downloads/thursday-music-1.0.0-darwin-amd64.zip',
          sha256: '34D6E79F8E1BA9CFDA8DBE8173A5AAA93D7759D0A671DE250F6C5C59695FB589',
        },
      ],
    },
    {
      id: 'linux',
      label: 'Linux',
      requirement: 'Debian/Ubuntu · Fedora/RHEL · Universal',
      summary: 'Native Linux builds with mDNS Thursday Connect and universal install.sh support.',
      tipLabel: 'Universal tar.gz install:',
      tipCommand: 'tar -xzf thursday-music-1.0.0-linux-amd64.tar.gz && ./install.sh',
      artifacts: [
        {
          id: 'linux-deb',
          platform: 'linux',
          label: 'Debian / Ubuntu',
          detail: 'amd64 package',
          format: '.deb',
          fileSize: '11.2 MB',
          fileName: 'thursday-music_1.0.0_amd64.deb',
          downloadUrl: '/downloads/thursday-music_1.0.0_amd64.deb',
          sha256: 'C91F7898EE19E14108C2279565F5F0A84BADF63EE6F99BB07402095D174000E3',
        },
        {
          id: 'linux-rpm',
          platform: 'linux',
          label: 'Fedora / RHEL',
          detail: 'x86_64 package',
          format: '.rpm',
          fileSize: '11.2 MB',
          fileName: 'thursday-music-1.0.0-1.x86_64.rpm',
          downloadUrl: '/downloads/thursday-music-1.0.0-1.x86_64.rpm',
          sha256: '6670809D32ECE100F4B36407585621C0C56E1D6BF2F1AFD19F0F2161301DBF23',
        },
        {
          id: 'linux-targz',
          platform: 'linux',
          label: 'Universal Archive',
          detail: 'amd64 · includes install.sh',
          format: '.tar.gz',
          fileSize: '11.3 MB',
          fileName: 'thursday-music-1.0.0-linux-amd64.tar.gz',
          downloadUrl: '/downloads/thursday-music-1.0.0-linux-amd64.tar.gz',
          sha256: '744F010F91A022D8C116DDF3EFD3C2AA878B6E2B3A51C7FFE6D809BCE319FABB',
        },
      ],
    },
  ] as DesktopPlatformGroup[],
};

export interface ResolvedRelease {
  appName: string;
  version: string | null;
  versionCode: number | null;
  releaseDate: string | null;
  fileSize: string | null;
  minAndroidVersion: string | null;
  apkUrl: string | null;
  hostingType: 'vercel-local' | 'external-https' | 'github' | 'unconfigured';
  releasePageUrl: string | null;
  sha256: string | null;
  changelog: string[];
  variants: AndroidVariant[];
  history: ReleaseHistoryItem[];
  source: 'static' | 'github' | 'unconfigured';
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / Math.pow(1024, i);
  return `${value.toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}

export function getInitialReleaseState(config: ReleaseConfig = releaseConfig): ResolvedRelease {
  const effectiveApkUrl = config.apkUrl ?? config.localApkPath ?? null;
  const hasStaticRelease = Boolean(
    effectiveApkUrl || config.releasePageUrl || config.version || config.versionCode !== null
  );
  const resolvedReleasePage =
    config.releasePageUrl ??
    (config.githubRepo ? `https://github.com/${config.githubRepo}/releases` : null);

  const hostingType: ResolvedRelease['hostingType'] = config.apkUrl
    ? config.apkUrl.startsWith('https://github.com/')
      ? 'github'
      : 'external-https'
    : config.localApkPath
      ? 'vercel-local'
      : 'unconfigured';

  const latestItem: ReleaseHistoryItem[] =
    hasStaticRelease && config.version
      ? [
          {
            version: config.version,
            versionCode: config.versionCode,
            releaseDate: config.releaseDate ?? 'Date pending',
            fileSize: config.fileSize,
            apkUrl: effectiveApkUrl,
            releasePageUrl: resolvedReleasePage,
            changelog: config.changelog,
            sha256: config.sha256,
            variants: androidVariants,
            isLatest: true,
          },
        ]
      : [];

  return {
    appName: config.appName,
    version: config.version,
    versionCode: config.versionCode,
    releaseDate: config.releaseDate,
    fileSize: config.fileSize,
    minAndroidVersion: config.minAndroidVersion,
    apkUrl: effectiveApkUrl,
    hostingType,
    releasePageUrl: resolvedReleasePage,
    sha256: config.sha256,
    changelog: config.changelog,
    variants: androidVariants,
    history: [...latestItem, ...archivedAndroidReleases],
    source: hasStaticRelease ? 'static' : 'unconfigured',
  };
}
