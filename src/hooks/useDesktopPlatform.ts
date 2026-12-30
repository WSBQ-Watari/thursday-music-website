import { useCallback, useEffect, useState } from 'react';
import { desktopReleaseInfo, type DesktopPlatformId } from '../config/release';

const SYNC_EVENT = 'thursday-desktop-platform-change';

export function isMobileOrTabletDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent.toLowerCase();
  const maxTouch = typeof navigator.maxTouchPoints === 'number' ? navigator.maxTouchPoints : 0;
  // iPadOS often reports Macintosh + maxTouchPoints > 1; Android reports Linux + Android
  return (
    /android|iphone|ipad|ipod|mobile|tablet/i.test(ua) ||
    (ua.includes('mac') && maxTouch > 1)
  );
}

export function detectDesktopPlatform(): DesktopPlatformId {
  if (typeof navigator === 'undefined') return 'windows';
  if (isMobileOrTabletDevice()) {
    return 'windows';
  }
  const ua = `${navigator.userAgent} ${navigator.platform ?? ''}`.toLowerCase();
  if (ua.includes('mac')) return 'macos';
  if (ua.includes('linux')) return 'linux';
  return 'windows';
}

export function useDesktopPlatform() {
  const [selectedOs, setSelectedOsState] = useState<DesktopPlatformId>(() =>
    detectDesktopPlatform()
  );

  useEffect(() => {
    const handleSync = (e: Event) => {
      const nextOs = (e as CustomEvent<DesktopPlatformId>).detail;
      if (nextOs) {
        setSelectedOsState(nextOs);
      }
    };
    window.addEventListener(SYNC_EVENT, handleSync);
    return () => window.removeEventListener(SYNC_EVENT, handleSync);
  }, []);

  const setSelectedOs = useCallback((nextOs: DesktopPlatformId) => {
    setSelectedOsState(nextOs);
    window.dispatchEvent(new CustomEvent<DesktopPlatformId>(SYNC_EVENT, { detail: nextOs }));
  }, []);

  const activeGroup =
    desktopReleaseInfo.platforms.find((p) => p.id === selectedOs) ??
    desktopReleaseInfo.platforms[0];

  const primaryArtifact = activeGroup.artifacts[0];

  return {
    selectedOs,
    setSelectedOs,
    activeGroup,
    primaryArtifact,
  };
}
