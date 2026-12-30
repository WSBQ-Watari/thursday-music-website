import React, { createContext, useContext, useEffect, useState } from 'react';

export type SeasonMode = 'christmas' | 'newyear';

/** Exact local midnight milestone: January 1, 2027 at 00:00:00.000 */
export const NEW_YEAR_2027_TIMESTAMP = new Date(2027, 0, 1, 0, 0, 0, 0).getTime();

/** Pure helper: determines active seasonal visual theme from a timestamp. */
export function resolveSeasonForTime(nowMs: number = Date.now(), search: string = ''): SeasonMode {
  if (search) {
    const override = new URLSearchParams(search).get('season');
    if (override === 'christmas' || override === 'newyear') {
      return override;
    }
  }
  return nowMs >= NEW_YEAR_2027_TIMESTAMP ? 'newyear' : 'christmas';
}

interface SeasonContextValue {
  season: SeasonMode;
  justEnteredNewYear: boolean;
}

const SeasonContext = createContext<SeasonContextValue>({
  season: 'christmas',
  justEnteredNewYear: false,
});

export const SeasonProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [season, setSeason] = useState<SeasonMode>(() =>
    resolveSeasonForTime(
      Date.now(),
      typeof window !== 'undefined' ? window.location.search : ''
    )
  );
  const [justEnteredNewYear, setJustEnteredNewYear] = useState(false);

  // Sync data-season attribute cleanly onto <html> for CSS seasonal tokens & lighting
  useEffect(() => {
    document.documentElement.setAttribute('data-season', season);
  }, [season]);

  // Silent background clock monitor: flips automatically at Jan 1, 2027 00:00:00
  useEffect(() => {
    const search = typeof window !== 'undefined' ? window.location.search : '';
    const override = new URLSearchParams(search).get('season');
    if (override === 'christmas' || override === 'newyear') {
      setSeason(override);
      return;
    }

    const syncClock = () => {
      const nextSeason = resolveSeasonForTime(Date.now());
      setSeason((prev) => {
        if (prev === 'christmas' && nextSeason === 'newyear') {
          setJustEnteredNewYear(true);
        }
        return nextSeason;
      });
    };

    syncClock();

    const intervalId = window.setInterval(syncClock, 1000);
    document.addEventListener('visibilitychange', syncClock);

    // Schedule precision wake-up at exact midnight 00:00:00 if within 32-bit timer range
    const msRemaining = NEW_YEAR_2027_TIMESTAMP - Date.now();
    let timeoutId: number | undefined;
    if (msRemaining > 0 && msRemaining <= 2_147_483_647) {
      timeoutId = window.setTimeout(syncClock, msRemaining + 25);
    }

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', syncClock);
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  return (
    <SeasonContext.Provider value={{ season, justEnteredNewYear }}>
      {children}
    </SeasonContext.Provider>
  );
};

export function useSeason(): SeasonContextValue {
  return useContext(SeasonContext);
}
