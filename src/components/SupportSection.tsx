import React from 'react';
import { ArrowUpRight, Coffee, Mail, MessageCircle } from 'lucide-react';
import { siteConfig } from '../config/site';

export const SupportSection: React.FC = () => {
  return (
    <section
      id="support"
      aria-labelledby="support-heading"
      className="py-16 sm:py-20 bg-[var(--bg-base)] border-b border-[var(--border-subtle)]"
    >
      <div
        itemScope
        itemType="https://schema.org/Person"
        className="mx-auto max-w-6xl px-4 sm:px-6"
      >
        <div className="surface-card rounded-2xl p-5 sm:p-6 lg:p-8 flex flex-col lg:flex-row lg:items-stretch justify-between gap-6 sm:gap-8 text-left">
          <div className="space-y-3 max-w-xl min-w-0">
            <h2
              id="support-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-pearl"
            >
              Built independently by{' '}
              <span itemProp="name">{siteConfig.creatorName}</span>
            </h2>
            <p className="text-sm leading-relaxed text-silver" itemProp="description">
              Creator &amp; developer behind{' '}
              <strong className="text-pearl font-medium">{siteConfig.parentBrand}</strong>. Reach out directly for feedback, PC builds, or bug reports — or buy me a chai if Thursday Music made your day better.
            </p>

            {/* Direct Links Bar */}
            <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium">
              {siteConfig.links.githubUrl && (
                <a
                  href={siteConfig.links.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pearl hover:text-[var(--color-accent)] transition inline-flex items-center gap-1"
                >
                  <span>GitHub ({siteConfig.links.githubHandle})</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-silver" aria-hidden="true" />
                </a>
              )}
              {siteConfig.links.instagramUrl && (
                <a
                  href={siteConfig.links.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pearl hover:text-[var(--color-accent)] transition inline-flex items-center gap-1"
                >
                  <span>Instagram ({siteConfig.links.instagramHandle})</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-silver" aria-hidden="true" />
                </a>
              )}
              {siteConfig.links.whatsappUrl && (
                <a
                  href={siteConfig.links.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${siteConfig.links.whatsappDisplay} (Chat Only)`}
                  className="text-[#25D366] hover:underline inline-flex items-center gap-1.5"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp · {siteConfig.links.whatsappDisplay} (Chat Only)</span>
                </a>
              )}
              {siteConfig.links.contactEmail && (
                <a
                  href={`mailto:${siteConfig.links.contactEmail}`}
                  aria-label={`Email ${siteConfig.links.contactEmail}`}
                  className="text-silver hover:text-pearl transition inline-flex items-center gap-1.5"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{siteConfig.links.contactEmail}</span>
                </a>
              )}
            </div>
          </div>

          <div className="shrink-0 flex items-center lg:self-stretch lg:justify-end">
            <a
              href={siteConfig.links.buyMeAChaiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--color-accent)] px-6 py-3.5 text-sm font-bold text-[var(--color-accent-ink)] hover:brightness-105 transition shadow-sm w-full sm:w-auto"
            >
              <Coffee className="h-4 w-4" aria-hidden="true" />
              <span>Buy Me a Chai</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
