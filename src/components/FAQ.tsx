import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import { getFaqItems, siteConfig } from '../config/site';
import { useReleaseInfo } from '../hooks/useReleaseInfo';

export const FAQ: React.FC = () => {
  const { release } = useReleaseInfo();
  const faqItems = getFaqItems(release.minAndroidVersion);
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-20 sm:py-24 bg-[var(--bg-base)]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-4 text-left min-w-0">
          <h2
            id="faq-heading"
            className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-pearl"
          >
            Questions
          </h2>
          <p className="text-sm leading-relaxed text-silver">
            Everything you need to know about Android v1.3.3 &amp; v1.3.1 (32-bit), PC Desktop, and reaching Parv Gaur.
          </p>
          {siteConfig.links.whatsappUrl && (
            <a
              href={siteConfig.links.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-pearl hover:text-[var(--color-accent)] transition"
            >
              <span>Message on WhatsApp</span>
              <ArrowUpRight className="h-4 w-4 text-silver" aria-hidden="true" />
            </a>
          )}
        </div>

        <div className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)] min-w-0">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;

            return (
              <div key={item.id}>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer group"
                >
                  <span className="text-sm sm:text-base font-medium text-pearl group-hover:text-[var(--color-accent)] transition-colors">
                    {item.question}
                  </span>
                  <Plus
                    className={`h-4 w-4 shrink-0 text-silver transition-transform duration-200 ${
                      isOpen ? 'rotate-45 text-pearl' : 'rotate-0'
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-5 pr-8 text-xs sm:text-sm leading-relaxed text-silver">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
