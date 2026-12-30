import { useCallback, useEffect, useState } from 'react';
import { androidVariants, type AndroidVariant, type AndroidVariantId } from '../config/release';

const SYNC_EVENT = 'thursday-android-variant-change';

/**
 * Picks the safest default APK variant for the visitor's Android version.
 * Android 7, 8, and 9 default to the lighter 32-bit legacy build (v1.3.1);
 * Android 10+ and desktop browsers default to the latest arm64/universal build (v1.3.3).
 */
export function detectAndroidVariant(userAgent?: string): AndroidVariantId {
  const rawUa =
    userAgent ?? (typeof navigator !== 'undefined' ? navigator.userAgent : '');
  const ua = rawUa.toLowerCase();
  const match = ua.match(/android\s+(\d+)/);
  if (match) {
    const major = Number.parseInt(match[1], 10);
    if (Number.isFinite(major) && major >= 7 && major <= 9) {
      return 'legacy';
    }
  }
  return 'modern';
}

export function getAndroidVariantById(id: AndroidVariantId): AndroidVariant {
  return androidVariants.find((v) => v.id === id) ?? androidVariants[0];
}

export function useAndroidVariant(initialOverride?: AndroidVariantId) {
  const [selectedVariantId, setSelectedVariantIdState] = useState<AndroidVariantId>(
    () => initialOverride ?? detectAndroidVariant()
  );

  useEffect(() => {
    const handleSync = (e: Event) => {
      const nextId = (e as CustomEvent<AndroidVariantId>).detail;
      if (nextId === 'modern' || nextId === 'legacy') {
        setSelectedVariantIdState(nextId);
      }
    };
    window.addEventListener(SYNC_EVENT, handleSync);
    return () => window.removeEventListener(SYNC_EVENT, handleSync);
  }, []);

  const setSelectedVariantId = useCallback((nextId: AndroidVariantId) => {
    setSelectedVariantIdState(nextId);
    window.dispatchEvent(new CustomEvent<AndroidVariantId>(SYNC_EVENT, { detail: nextId }));
  }, []);

  const activeVariant = getAndroidVariantById(selectedVariantId);
  const alternateVariant =
    androidVariants.find((v) => v.id !== activeVariant.id) ?? androidVariants[1];

  return {
    selectedVariantId,
    setSelectedVariantId,
    activeVariant,
    alternateVariant,
    variants: androidVariants,
  };
}
