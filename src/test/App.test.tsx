import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { App } from '../App';
import { formatBytes, getInitialReleaseState, releaseConfig } from '../config/release';
import { resolveSeasonForTime } from '../context/SeasonContext';
import { detectDesktopPlatform, isMobileOrTabletDevice } from '../hooks/useDesktopPlatform';
import { detectAndroidVariant } from '../hooks/useAndroidVariant';

describe('Thursday Music Official Product Showcase Website', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders clean architectural Navbar and Hero with headline and 3-screen preview', () => {
    window.history.pushState({}, '', '/');
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: /Music that feels right\./i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Release · Android v1\.3\.3 & v1\.3\.1 \(32-bit\) · Desktop v1\.0\.2/i)
    ).toBeInTheDocument();
    expect(screen.queryByText(/Celebrate 2027/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/to 2027/i)).not.toBeInTheDocument();

    expect(screen.getByRole('link', { name: /Download v1\.3\.3 APK \(72\.8 MB\)/i })).toHaveAttribute(
      'href',
      '/download/latest?variant=modern'
    );

    // Quick Android build switcher inside Hero updates top CTA to older 32-bit build (v1.3.1)
    fireEvent.click(screen.getByRole('button', { name: /Android 7–9\/10 · 32-bit \(v1\.3\.1\)/i }));
    expect(screen.getByRole('link', { name: /Download v1\.3\.1 APK \(40\.7 MB\)/i })).toHaveAttribute(
      'href',
      '/download/latest?variant=legacy'
    );
    // Switch back to modern arm64 build (v1.3.3)
    fireEvent.click(screen.getByRole('button', { name: /Android 10\+ \(v1\.3\.3\)/i }));
    expect(screen.getByRole('link', { name: /Download v1\.3\.3 APK \(72\.8 MB\)/i })).toBeInTheDocument();

    expect(
      screen.getByRole('link', { name: /Download Thursday Music Desktop for Windows/i })
    ).toHaveAttribute('href', '/downloads/THURSDAY_MUSIC_1.0.2_x64_en-US.msi');

    // Quick Desktop OS switcher inside Hero updates top CTA immediately and shows Intel Mac alt link
    fireEvent.click(screen.getByRole('button', { name: /^macOS$/i }));
    expect(
      screen.getByRole('link', { name: /Download Thursday Music Desktop for macOS/i })
    ).toHaveAttribute('href', '/downloads/thursday-music-1.0.0-darwin-arm64.zip');
    expect(
      screen.getByRole('link', { name: /Intel Mac \(11\.4 MB\)/i })
    ).toHaveAttribute('href', '/downloads/thursday-music-1.0.0-darwin-amd64.zip');

    expect(screen.getByRole('link', { name: /Explore screens/i })).toBeInTheDocument();

    expect(screen.getAllByAltText(/Thursday Music Now Playing live screen/i).length).toBeGreaterThan(0);

    const nav = screen.getByRole('navigation', { name: /Primary Navigation/i });
    for (const label of ['Features', 'Android', 'Desktop', 'Support', 'FAQ']) {
      expect(nav).toHaveTextContent(label);
    }
  });

  it('switches automatically from Christmas snowfall to New Year 2027 theme at 00:00 Jan 1', () => {
    const beforeMidnight = new Date(2026, 11, 31, 23, 59, 58, 0);
    const atMidnight = new Date(2027, 0, 1, 0, 0, 0, 0);

    expect(resolveSeasonForTime(beforeMidnight.getTime())).toBe('christmas');
    expect(resolveSeasonForTime(atMidnight.getTime())).toBe('newyear');

    vi.useFakeTimers();
    vi.setSystemTime(beforeMidnight);

    window.history.pushState({}, '', '/');
    const { unmount } = render(<App />);
    expect(document.documentElement.getAttribute('data-season')).toBe('christmas');

    act(() => {
      vi.advanceTimersByTime(3000);
    });

    expect(document.documentElement.getAttribute('data-season')).toBe('newyear');
    unmount();
  });

  it('opens and closes mobile navigation drawer', () => {
    window.history.pushState({}, '', '/');
    render(<App />);

    const menuButton = screen.getByRole('button', { name: /Open navigation menu/i });
    fireEvent.click(menuButton);
    expect(screen.getByRole('dialog', { name: /Mobile navigation/i })).toBeInTheDocument();

    const closeButtons = screen.getAllByRole('button', { name: /Close navigation menu/i });
    fireEvent.click(closeButtons[0]);
  });

  it('defaults to Now Playing in Showcase and switches across all 7 official screenshots', () => {
    window.history.pushState({}, '', '/');
    render(<App />);

    const nowPlayingTab = screen.getByRole('tab', { name: /03\s*Now Playing/i });
    expect(nowPlayingTab).toHaveAttribute('aria-selected', 'true');

    const expectedLabels = [
      'Home',
      'Search',
      'Now Playing',
      'Lyrics',
      'About',
      'Queue',
      'Settings',
    ];

    for (const label of expectedLabels) {
      const tab = screen.getByRole('tab', { name: new RegExp(label, 'i') });
      fireEvent.click(tab);
      expect(tab).toHaveAttribute('aria-selected', 'true');
    }

    for (const screenName of ['Home', 'Search', 'Now Playing', 'Lyrics', 'About', 'Queue', 'Settings']) {
      const img = screen.getAllByAltText(`Thursday Music ${screenName} screen`);
      expect(img.length).toBeGreaterThan(0);
    }
  });

  it('renders Highlights grid, Desktop Client launch, Buy Me a Chai, and Creator attribution', () => {
    window.history.pushState({}, '', '/');
    render(<App />);

    expect(screen.getByRole('heading', { level: 2, name: /Built clean\. Upgraded for v1\.3\.3\./i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: /UI Bug Fixes & Polish/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: /Desktop Client is Out/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /Built independently by Parv Gaur/i })).toBeInTheDocument();

    const chaiLinks = screen.getAllByRole('link', { name: /Buy Me a Chai/i });
    expect(chaiLinks[0]).toHaveAttribute('href', 'https://buymeachai.ezee.li/Parvv');

    const githubNavLink = screen.getByRole('link', {
      name: /Thursday Music GitHub Repository/i,
    });
    expect(githubNavLink).toHaveAttribute(
      'href',
      'https://github.com/WSBQ-Watari/THURSDAY-MUSIC-1.3v'
    );

    const winTab = screen.getByRole('tab', { name: /^Windows$/i });
    const macTab = screen.getByRole('tab', { name: /^macOS$/i });
    const linuxTab = screen.getByRole('tab', { name: /^Linux$/i });

    fireEvent.click(winTab);
    expect(
      screen.getAllByRole('link', { name: /Windows x64 Installer \(v1\.0\.2\)/i })[0]
    ).toHaveAttribute('href', '/downloads/THURSDAY_MUSIC_1.0.2_x64_en-US.msi');
    expect(screen.queryByText(/Portable Zip \(v1\.0\.0\)/i)).not.toBeInTheDocument();

    fireEvent.click(macTab);
    expect(
      screen.getAllByRole('link', { name: /Apple Silicon/i })[0]
    ).toHaveAttribute('href', '/downloads/thursday-music-1.0.0-darwin-arm64.zip');
    expect(
      screen.getAllByRole('link', { name: /Intel Mac/i })[0]
    ).toHaveAttribute('href', '/downloads/thursday-music-1.0.0-darwin-amd64.zip');

    fireEvent.click(linuxTab);
    expect(
      screen.getAllByRole('link', { name: /Debian \/ Ubuntu/i })[0]
    ).toHaveAttribute('href', '/downloads/thursday-music_1.0.0_amd64.deb');
    expect(
      screen.getAllByRole('link', { name: /Fedora \/ RHEL/i })[0]
    ).toHaveAttribute('href', '/downloads/thursday-music-1.0.0-1.x86_64.rpm');
    expect(
      screen.getAllByRole('link', { name: /Universal Archive/i })[0]
    ).toHaveAttribute('href', '/downloads/thursday-music-1.0.0-linux-amd64.tar.gz');

    const hapticSwitch = screen.getByRole('switch', {
      name: /Toggle personalization haptic ticks preview/i,
    });
    expect(hapticSwitch).toHaveAttribute('aria-checked', 'true');
    fireEvent.click(hapticSwitch);
    expect(hapticSwitch).toHaveAttribute('aria-checked', 'false');
  });

  it('renders concise FAQ items and toggles answers', () => {
    window.history.pushState({}, '', '/');
    render(<App />);

    const accountQ = screen.getByRole('button', { name: /Do I need an account or subscription\?/i });
    expect(accountQ).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(accountQ);
    expect(accountQ).toHaveAttribute('aria-expanded', 'true');

    expect(screen.getByRole('button', { name: /How can I contact the developer/i })).toBeInTheDocument();
  });

  it('renders /download, /download/latest, and /releases routes cleanly with both Android variants', async () => {
    window.history.pushState({}, '', '/download');
    const d1 = render(<App />);
    const downloadButtons = await screen.findAllByRole('button', { name: /Download v1\.3\.3 APK/i });
    expect(downloadButtons.length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/Get Thursday Music v1\.3\.3\./i)).toBeInTheDocument();

    // Switch to 32-bit older Android tab inside DownloadSection
    fireEvent.click(screen.getByRole('tab', { name: /Android 7–9\/10 · 32-bit/i }));
    expect(await screen.findByRole('button', { name: /Download v1\.3\.1 APK \(40\.7 MB\)/i })).toBeInTheDocument();
    // Switch back to arm64 latest tab
    fireEvent.click(screen.getByRole('tab', { name: /Android 10\+ · arm64/i }));
    expect(await screen.findByRole('button', { name: /Download v1\.3\.3 APK \(72\.8 MB\)/i })).toBeInTheDocument();
    d1.unmount();

    window.history.pushState({}, '', '/download/latest?variant=legacy');
    const d2 = render(<App />);
    expect(screen.getByText(/Latest Release/i)).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Android 7–9\/10 · 32-bit/i })).toHaveAttribute('aria-selected', 'true');
    d2.unmount();

    window.history.pushState({}, '', '/releases');
    const d3 = render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: /Releases/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Download v1\.3\.3 \(72\.8 MB\)/i })).toHaveAttribute(
      'href',
      'https://github.com/WSBQ-Watari/THURSDAY-MUSIC-1.3v/releases/download/v1.3.3/ThursdayMusic-v1.3.3-universal.apk'
    );
    expect(screen.getByRole('link', { name: /Download v1\.3\.1 \(40\.7 MB\)/i })).toHaveAttribute(
      'href',
      'https://github.com/WSBQ-Watari/THURSDAY-MUSIC-1.3v/releases/download/v1.3.3/ThursdayMusic-V-1.3.1-android-7.8.9.apk'
    );
    expect(screen.getByText(/48EE042143C2CA635A0D89F9E4DA4A1CC964BB78A2EF39129F1D9280817DE92E/i)).toBeInTheDocument();
    expect(screen.getByText(/36D65A98F9605B38ABC9644F78ADA609BD1CC5169E7C70CA74CDFC2B26631922/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /Android v1\.3$/i })).toBeInTheDocument();
    d3.unmount();

    expect(formatBytes(24 * 1024 * 1024)).toBe('24.0 MB');
    const resolved = getInitialReleaseState({
      ...releaseConfig,
      apkUrl: null,
      localApkPath: '/downloads/v1.3.apk',
      version: 'v1.3',
      versionCode: 18,
    });
    expect(resolved.hostingType).toBe('vercel-local');
    expect(resolved.versionCode).toBe(18);
  });

  it('auto-detects legacy 32-bit Android 7–9 vs modern Android 10+ devices', () => {
    expect(
      detectAndroidVariant('Mozilla/5.0 (Linux; Android 7.1.2; Redmi 4) AppleWebKit/537.36')
    ).toBe('legacy');
    expect(
      detectAndroidVariant('Mozilla/5.0 (Linux; Android 8.1.0; SM-J730F) AppleWebKit/537.36')
    ).toBe('legacy');
    expect(
      detectAndroidVariant('Mozilla/5.0 (Linux; Android 9; Pixel 2) AppleWebKit/537.36')
    ).toBe('legacy');
    expect(
      detectAndroidVariant('Mozilla/5.0 (Linux; Android 10; SM-A505F) AppleWebKit/537.36')
    ).toBe('modern');
    expect(
      detectAndroidVariant('Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36')
    ).toBe('modern');
    expect(
      detectAndroidVariant('Mozilla/5.0 (Linux; Android 17; Pixel 11) AppleWebKit/537.36')
    ).toBe('modern');
    expect(
      detectAndroidVariant('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36')
    ).toBe('modern');
  });

  it('defaults to dark theme as 1st priority and supports light/dark toggling via Navbar and Highlights controls', () => {
    window.history.pushState({}, '', '/');
    localStorage.clear();
    const origMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === '(prefers-color-scheme: light)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })) as unknown as typeof window.matchMedia;

    try {
      const { unmount } = render(<App />);

      // Dark theme must stay 1st priority even when OS reports prefers-color-scheme: light
      expect(document.documentElement.classList.contains('dark')).toBe(true);
      expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
      expect(localStorage.getItem('thursday-theme')).toBeNull();

      const toggleButtons = screen.getAllByRole('button', {
        name: /(Switch to light mode|Switch to dark mode)/i,
      });
      expect(toggleButtons.length).toBeGreaterThan(0);
      const navToggle = toggleButtons[0];

      fireEvent.click(navToggle);
      expect(document.documentElement.classList.contains('light')).toBe(true);
      expect(document.documentElement.getAttribute('data-theme')).toBe('light');
      expect(localStorage.getItem('thursday-theme')).toBe('light');

      const lightModeBtn = screen.getByRole('button', { name: /^Light Mode$/i });
      const darkModeBtn = screen.getByRole('button', { name: /^Dark Mode$/i });

      fireEvent.click(darkModeBtn);
      expect(darkModeBtn).toHaveAttribute('aria-pressed', 'true');
      expect(lightModeBtn).toHaveAttribute('aria-pressed', 'false');
      expect(document.documentElement.classList.contains('dark')).toBe(true);
      expect(localStorage.getItem('thursday-theme')).toBe('dark');

      fireEvent.click(lightModeBtn);
      expect(lightModeBtn).toHaveAttribute('aria-pressed', 'true');
      expect(darkModeBtn).toHaveAttribute('aria-pressed', 'false');
      expect(document.documentElement.classList.contains('light')).toBe(true);
      expect(localStorage.getItem('thursday-theme')).toBe('light');

      unmount();
    } finally {
      window.matchMedia = origMatchMedia;
    }
  });

  it('renders Privacy Policy, Terms, and 404 routes cleanly', () => {
    window.history.pushState({}, '', '/privacy');
    const p1 = render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: /Privacy Policy/i })).toBeInTheDocument();
    p1.unmount();

    window.history.pushState({}, '', '/terms');
    const t1 = render(<App />);
    expect(
      screen.getByRole('heading', { level: 1, name: /Terms and Conditions/i })
    ).toBeInTheDocument();
    t1.unmount();

    window.history.pushState({}, '', '/does-not-exist');
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: /Page not found\./i })).toBeInTheDocument();
  });

  it('prevents mobile phones and tablets from mis-detecting desktop macOS or Linux builds', () => {
    const origUa = navigator.userAgent;
    const origPlatform = navigator.platform;
    const origTouchPoints = navigator.maxTouchPoints;

    try {
      Object.defineProperty(navigator, 'userAgent', {
        configurable: true,
        value: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Mobile Safari/537.36',
      });
      expect(isMobileOrTabletDevice()).toBe(true);
      expect(detectDesktopPlatform()).toBe('windows');

      Object.defineProperty(navigator, 'userAgent', {
        configurable: true,
        value: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15',
      });
      expect(isMobileOrTabletDevice()).toBe(true);
      expect(detectDesktopPlatform()).toBe('windows');

      Object.defineProperty(navigator, 'userAgent', {
        configurable: true,
        value: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_5) AppleWebKit/605.1.15',
      });
      Object.defineProperty(navigator, 'maxTouchPoints', {
        configurable: true,
        value: 5,
      });
      expect(isMobileOrTabletDevice()).toBe(true);
      expect(detectDesktopPlatform()).toBe('windows');
    } finally {
      Object.defineProperty(navigator, 'userAgent', { configurable: true, value: origUa });
      Object.defineProperty(navigator, 'platform', { configurable: true, value: origPlatform });
      Object.defineProperty(navigator, 'maxTouchPoints', {
        configurable: true,
        value: origTouchPoints,
      });
    }
  });
});
