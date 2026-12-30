import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { entranceTransition } from '../config/motion';
import { howItWorksSteps } from '../config/site';

export const HowItWorksSection: React.FC = () => {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const current = howItWorksSteps[activeStepIdx];

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="py-24 sm:py-28 bg-[var(--bg-base)] border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={entranceTransition()}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#7564FF]">
              How It Works
            </p>
            <h2
              id="how-it-works-heading"
              className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-pearl"
            >
              From finding a track to sharing a moment.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-silver">
            Step through the five core workflows across Thursday Music to see how discovery, playback, queue staging, customization, and sharing connect.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-12 items-start">
          {/* Left 5 cols: Interactive Step Selector List */}
          <div className="lg:col-span-5 space-y-3" role="tablist" aria-label="How Thursday Music works steps">
            {howItWorksSteps.map((item, idx) => {
              const selected = idx === activeStepIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveStepIdx(idx)}
                  className={`w-full text-left rounded-2xl p-4 flex items-center justify-between gap-4 transition-all ${
                    selected
                      ? 'neu-raised ring-1 ring-[#7564FF]/50'
                      : 'neu-inset opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold text-[#090A0E]"
                      style={{ backgroundColor: selected ? item.accentColor : '#C7CAD3' }}
                    >
                      {item.step}
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-sm sm:text-base font-bold text-pearl">
                        {item.title}
                      </p>
                      <p className="truncate text-xs text-silver">{item.summary}</p>
                    </div>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      selected ? 'text-pearl translate-x-0.5' : 'text-silver/50'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right 7 cols: Visual Flow Diagram & Step Breakdown */}
          <div className="lg:col-span-7 neu-raised rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
              <div>
                <span
                  className="inline-block rounded-full px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#090A0E]"
                  style={{ backgroundColor: current.accentColor }}
                >
                  Workflow {current.step}
                </span>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-pearl">
                  {current.title}
                </h3>
              </div>

              <span className="font-mono text-xs text-silver">
                {activeStepIdx + 1} / {howItWorksSteps.length}
              </span>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-silver">{current.summary}</p>

            {/* Pipeline Node Diagram */}
            <div className="neu-inset rounded-2xl p-4 sm:p-5">
              <p className="font-mono text-[10px] uppercase tracking-widest text-silver mb-3">
                Signal &amp; Interaction Path
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                {howItWorksSteps.map((node, i) => (
                  <React.Fragment key={node.id}>
                    <span
                      className={`rounded-lg px-2.5 py-1.5 border ${
                        i === activeStepIdx
                          ? 'bg-[var(--bg-surface)] text-pearl border-[var(--border-subtle)] font-semibold'
                          : 'bg-[var(--bg-base)]/60 text-silver/65 border-[var(--border-subtle)]'
                      }`}
                    >
                      {node.step} {node.title}
                    </span>
                    {i < howItWorksSteps.length - 1 && (
                      <ArrowRight className="h-3.5 w-3.5 text-silver/40 shrink-0" aria-hidden="true" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <ul className="space-y-3">
              {current.details.map((detail) => (
                <li
                  key={detail}
                  className="surface-flat flex items-center gap-3 rounded-xl px-4 py-3 text-xs sm:text-sm text-pearl"
                >
                  <Check
                    className="h-4 w-4 shrink-0"
                    style={{ color: current.accentColor }}
                    aria-hidden="true"
                  />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

