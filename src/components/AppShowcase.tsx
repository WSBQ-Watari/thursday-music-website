import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  siteConfig,
  type ShowcaseScreenConfig,
  type ShowcaseTabId,
} from '../config/site';
import { panelTransition } from '../config/motion';

const ScreenMockupBody: React.FC<{ screen: ShowcaseScreenConfig }> = ({ screen }) => {
  if (screen.screenshotUrl) {
    return (
      <img
        src={screen.screenshotUrl}
        alt={`Thursday Music ${screen.label} screen`}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top"
      />
    );
  }

  return (
    <div className="flex h-full items-center justify-center p-6 text-center bg-[var(--bg-surface)]">
      <p className="text-xs text-silver">{screen.label}</p>
    </div>
  );
};

export const AppShowcase: React.FC = () => {
  const [activeId, setActiveId] = useState<ShowcaseTabId>('now-playing');
  const mobileStripRef = useRef<HTMLDivElement>(null);

  const activeIndex = Math.max(
    0,
    siteConfig.showcaseScreens.findIndex((s) => s.id === activeId)
  );
  const activeScreen = siteConfig.showcaseScreens[activeIndex];

  // Center horizontally inside the strip ONLY without scrolling the whole document vertically
  const scrollStripToIndex = (index: number, behavior: ScrollBehavior = 'smooth') => {
    const container = mobileStripRef.current;
    if (!container) return;
    const child = container.children[index] as HTMLElement | undefined;
    if (!child) return;
    const targetLeft =
      child.offsetLeft - (container.clientWidth - child.clientWidth) / 2;
    if (behavior === 'auto' || typeof container.scrollTo !== 'function') {
      container.scrollLeft = Math.max(0, targetLeft);
    } else {
      container.scrollTo({ left: Math.max(0, targetLeft), behavior });
    }
  };

  useEffect(() => {
    scrollStripToIndex(activeIndex, 'auto');
    // Only position horizontally on initial mount without vertical scroll interference
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectTab = (id: ShowcaseTabId, index: number) => {
    setActiveId(id);
    scrollStripToIndex(index);
  };

  const handleStep = (delta: -1 | 1) => {
    const nextIdx =
      (activeIndex + delta + siteConfig.showcaseScreens.length) %
      siteConfig.showcaseScreens.length;
    handleSelectTab(siteConfig.showcaseScreens[nextIdx].id, nextIdx);
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-16 sm:py-24 lg:py-28 bg-[var(--bg-base)] border-b border-[var(--border-subtle)]"
    >
      <div id="showcase" className="scroll-mt-20" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 gap-10 lg:gap-12 lg:grid-cols-12 items-center">
        {/* Left Interactive Editorial Screen List */}
        <div className="lg:col-span-5 min-w-0 space-y-6 sm:space-y-8 text-left">
          <div className="space-y-2.5">
            <h2
              id="experience-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-pearl"
            >
              Inside version 1.3.
            </h2>
            <p className="text-sm sm:text-base text-silver">
              Inspect every real screen across Android — centered on the active player.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Application screens"
            className="space-y-1 py-2 border-y border-[var(--border-subtle)]"
          >
            {siteConfig.showcaseScreens.map((screen, index) => {
              const selected = screen.id === activeId;
              return (
                <button
                  key={screen.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectTab(screen.id, index)}
                  className={`w-full py-3.5 px-3 rounded-xl text-left transition-colors cursor-pointer flex items-start justify-between gap-4 group ${selected
                    ? 'bg-[var(--bg-surface)]/80 text-pearl'
                    : 'text-silver hover:text-pearl hover:bg-[var(--bg-surface)]/40'
                    }`}
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`font-mono text-[11px] shrink-0 ${selected ? 'text-[var(--color-accent)]' : 'text-silver/60'
                          }`}
                      >
                        0{index + 1}
                      </span>
                      <span className="font-display text-sm sm:text-base font-semibold truncate">
                        {screen.label}
                      </span>
                    </div>
                    {selected && (
                      <p className="text-xs leading-relaxed text-silver pl-6 pr-2">
                        {screen.caption}
                      </p>
                    )}
                  </div>
                  <span
                    className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full transition-opacity ${selected
                      ? 'bg-[var(--color-accent)] opacity-100'
                      : 'bg-silver opacity-0 group-hover:opacity-40'
                      }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Hardware Showcase Stage */}
        <div className="lg:col-span-7 min-w-0 lg:pl-4">
          {/* Desktop (lg+) Centered 3-Phone Carousel */}
          <div className="hidden lg:flex w-full items-center justify-between gap-2.5 xl:gap-4">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous screen"
              className="btn-secondary flex h-10 w-10 shrink-0 items-center justify-center rounded-full cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4 text-pearl" />
            </button>

            <div className="flex flex-1 min-w-0 items-center justify-center gap-2.5 xl:gap-4">
              {siteConfig.showcaseScreens.map((screen, idx) => {
                const isSelected = screen.id === activeId;
                const offset = idx - activeIndex;
                if (Math.abs(offset) > 1) return null;

                return (
                  <motion.button
                    key={screen.id}
                    type="button"
                    onClick={() => handleSelectTab(screen.id, idx)}
                    layout
                    animate={{
                      scale: isSelected ? 1 : 0.94,
                      opacity: isSelected ? 1 : 0.45,
                    }}
                    transition={panelTransition}
                    aria-label={`Preview ${screen.label} screen`}
                    className={`relative shrink-0 rounded-[28px] xl:rounded-[34px] phone-frame p-1.5 xl:p-2 aspect-[9/19.2] cursor-pointer ${
                      isSelected
                        ? 'w-[186px] xl:w-[214px] z-20 ring-1 ring-[var(--color-accent)]/50'
                        : 'w-[116px] xl:w-[134px] z-10 hover:opacity-75'
                    }`}
                  >
                    <div className="h-full w-full overflow-hidden rounded-[22px] xl:rounded-[26px] bg-black">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`${screen.id}-${isSelected}`}
                          initial={{ opacity: 0.7 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.16 }}
                          className="h-full w-full"
                        >
                          <ScreenMockupBody screen={screen} />
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next screen"
              className="btn-secondary flex h-10 w-10 shrink-0 items-center justify-center rounded-full cursor-pointer"
            >
              <ChevronRight className="h-4 w-4 text-pearl" />
            </button>
          </div>

          {/* Phone & Tablet (< lg) Smooth Swipe Strip + Safe Controls */}
          <div className="lg:hidden space-y-4">
            <div className="flex items-center justify-between gap-3 px-1">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-mono text-xs text-[var(--color-accent)] shrink-0">
                  0{activeIndex + 1}
                </span>
                <span className="font-display text-sm font-semibold text-pearl truncate">
                  {activeScreen.label}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  aria-label="Previous screen on mobile"
                  className="btn-secondary flex h-9 w-9 items-center justify-center rounded-full cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4 text-pearl" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  aria-label="Next screen on mobile"
                  className="btn-secondary flex h-9 w-9 items-center justify-center rounded-full cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4 text-pearl" />
                </button>
              </div>
            </div>

            <div className="w-full overflow-hidden">
              <div
                ref={mobileStripRef}
                className="flex w-full gap-4 overflow-x-auto snap-x snap-mandatory pb-3 px-1 no-scrollbar"
              >
                {siteConfig.showcaseScreens.map((screen, idx) => {
                  const selected = screen.id === activeId;
                  return (
                    <button
                      key={screen.id}
                      type="button"
                      onClick={() => handleSelectTab(screen.id, idx)}
                      aria-label={`Preview ${screen.label} screen`}
                      className={`snap-center shrink-0 w-[220px] sm:w-[250px] max-w-[75vw] rounded-[30px] phone-frame p-2 aspect-[9/19.2] text-left cursor-pointer transition-opacity ${selected ? 'ring-1 ring-[var(--color-accent)] opacity-100' : 'opacity-75'
                        }`}
                    >
                      <div className="h-full w-full overflow-hidden rounded-[22px] bg-black">
                        <ScreenMockupBody screen={screen} />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
            <p className="text-center text-xs text-silver px-2">{activeScreen.caption}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
