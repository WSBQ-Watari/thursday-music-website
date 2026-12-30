import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Cpu, Disc3, Library, Palette, Share2, Sliders, Sparkles } from 'lucide-react';
import {
  detailedFeatures,
  featureCategories,
  type FeatureCategoryId,
  type FeatureStatus,
} from '../config/site';
import { entranceTransition } from '../config/motion';

const categoryIcons: Record<FeatureCategoryId, React.ReactNode> = {
  'music-player': <Disc3 className="h-4 w-4" aria-hidden="true" />,
  'smart-playback': <Sliders className="h-4 w-4" aria-hidden="true" />,
  'music-discovery': <Sparkles className="h-4 w-4" aria-hidden="true" />,
  customization: <Palette className="h-4 w-4" aria-hidden="true" />,
  'social-sharing': <Share2 className="h-4 w-4" aria-hidden="true" />,
  library: <Library className="h-4 w-4" aria-hidden="true" />,
};

export const Features: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | FeatureCategoryId>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | FeatureStatus>('all');

  const visibleCategories = featureCategories.filter(
    (cat) => selectedCategory === 'all' || cat.id === selectedCategory
  );

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="py-24 sm:py-28 bg-[var(--bg-base)] border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
        {/* Clean Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={entranceTransition()}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full glass-surface px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFB347]">
              Core Capabilities
            </span>
            <h2
              id="features-heading"
              className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] text-pearl"
            >
              Engineered across six sonic systems.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-silver">
            Explore Thursday Music’s upgraded v1.3 playback architecture — filter by system or build status.
          </p>
        </motion.div>

        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-3 border-b border-[var(--border-subtle)]">
          <div
            role="tablist"
            aria-label="Feature categories"
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1 max-w-full"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-medium transition-all ${
                selectedCategory === 'all'
                  ? 'neu-btn-dimensional'
                  : 'neu-inset text-silver hover:text-pearl'
              }`}
            >
              All ({detailedFeatures.length})
            </button>

            {featureCategories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium transition-all ${
                    active
                      ? 'neu-raised text-pearl ring-1 ring-white/15'
                      : 'neu-inset text-silver hover:text-pearl'
                  }`}
                >
                  <span style={{ color: cat.accentColor }}>{categoryIcons[cat.id]}</span>
                  <span>
                    {cat.code}. {cat.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="glass-surface inline-flex shrink-0 items-center gap-1 rounded-full p-1">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'implemented', label: 'Implemented' },
                { id: 'planned', label: 'Planned' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setStatusFilter(item.id)}
                className={`rounded-full px-3 py-1 text-[11px] font-medium transition-all ${
                  statusFilter === item.id
                    ? 'neu-raised text-pearl'
                    : 'text-silver/80 hover:text-pearl'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Sleek Studio Feature Bento Sections */}
        <div className="space-y-8">
          {visibleCategories.map((category) => {
            const categoryItems = detailedFeatures.filter(
              (f) =>
                f.category === category.id &&
                (statusFilter === 'all' || f.status === statusFilter)
            );

            if (categoryItems.length === 0) return null;

            return (
              <div
                key={category.id}
                className="neu-raised rounded-3xl p-5 sm:p-7 space-y-5"
              >
                {/* Compact Category Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
                  <div className="flex items-center gap-3">
                    <span
                      className="neu-inset flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                      style={{ color: category.accentColor }}
                    >
                      {categoryIcons[category.id]}
                    </span>
                    <div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-pearl">
                        {category.title}
                      </h3>
                      <p className="text-xs text-silver">
                        {category.summary}
                      </p>
                    </div>
                  </div>
                  <span
                    className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] shrink-0"
                    style={{ color: category.accentColor }}
                  >
                    System {category.code}
                  </span>
                </div>

                {/* Spec Cards */}
                <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
                  {categoryItems.map((feature) => (
                    <article
                      key={feature.id}
                      className="neu-inset rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3.5 hover:border-white/15 transition-colors"
                    >
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-display text-sm sm:text-base font-bold text-pearl leading-snug">
                            {feature.title}
                          </h4>
                          {feature.status === 'implemented' ? (
                            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--bg-surface)] px-2 py-0.5 text-[10px] font-medium text-[#2CE5C6] border border-[#2CE5C6]/25">
                              <CheckCircle2 className="h-2.5 w-2.5" aria-hidden="true" />
                              Core
                            </span>
                          ) : (
                            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--bg-surface)] px-2 py-0.5 text-[10px] font-medium text-[#FFB347] border border-[#FFB347]/25">
                              <Clock className="h-2.5 w-2.5" aria-hidden="true" />
                              Planned
                            </span>
                          )}
                        </div>

                        <p className="text-xs leading-relaxed text-silver">
                          {feature.whatItDoes}
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-[var(--border-subtle)] flex items-center gap-2 text-[10px] font-mono text-silver/75">
                        <Cpu
                          className="h-3 w-3 shrink-0"
                          style={{ color: category.accentColor }}
                          aria-hidden="true"
                        />
                        <span className="truncate">{feature.technicalNote}</span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
