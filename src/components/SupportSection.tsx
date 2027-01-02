import React from 'react';
import {
  ArrowUpRight,
  AtSign,
  Code2,
  Coffee,
  Mail,
  MessageCircle,
  type LucideIcon,
} from 'lucide-react';
import { siteConfig } from '../config/site';

interface ContactItem {
  id: string;
  label: string;
  value: string;
  href: string;
  icon: LucideIcon;
  iconClass: string;
  valueClass: string;
  ariaLabel: string;
  external: boolean;
}

export const SupportSection: React.FC = () => {
  const contactItems: ContactItem[] = [
    ...(siteConfig.links.githubUrl
      ? [
          {
            id: 'github',
            label: 'GitHub',
            value: siteConfig.links.githubHandle,
            href: siteConfig.links.githubUrl,
            icon: Code2,
            iconClass: 'text-silver group-hover:text-[var(--color-accent)] transition-colors',
            valueClass: 'text-pearl',
            ariaLabel: `GitHub (${siteConfig.links.githubHandle})`,
            external: true,
          },
        ]
      : []),
    ...(siteConfig.links.instagramUrl
      ? [
          {
            id: 'instagram',
            label: 'Instagram',
            value: siteConfig.links.instagramHandle,
            href: siteConfig.links.instagramUrl,
            icon: AtSign,
            iconClass: 'text-silver group-hover:text-[var(--color-accent)] transition-colors',
            valueClass: 'text-pearl',
            ariaLabel: `Instagram (${siteConfig.links.instagramHandle})`,
            external: true,
          },
        ]
      : []),
    ...(siteConfig.links.whatsappUrl
      ? [
          {
            id: 'whatsapp',
            label: 'WhatsApp (Chat Only)',
            value: siteConfig.links.whatsappDisplay,
            href: siteConfig.links.whatsappUrl,
            icon: MessageCircle,
            iconClass: 'text-[#25D366]',
            valueClass: 'text-pearl',
            ariaLabel: `WhatsApp ${siteConfig.links.whatsappDisplay} (Chat Only)`,
            external: true,
          },
        ]
      : []),
    ...(siteConfig.links.contactEmail
      ? [
          {
            id: 'email',
            label: 'Email',
            value: siteConfig.links.contactEmail,
            href: `mailto:${siteConfig.links.contactEmail}`,
            icon: Mail,
            iconClass: 'text-silver group-hover:text-pearl transition-colors',
            valueClass: 'text-pearl',
            ariaLabel: `Email ${siteConfig.links.contactEmail}`,
            external: false,
          },
        ]
      : []),
  ];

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
        <div className="surface-card rounded-2xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center text-left">
          {/* Left Column: Creator Attribution & Organized 2x2 Contact Grid */}
          <div className="lg:col-span-7 min-w-0 space-y-5">
            <div className="space-y-2.5">
              <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--color-accent)]">
                Developer · {siteConfig.parentBrand}
              </span>
              <h2
                id="support-heading"
                className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-pearl"
              >
                Built independently by{' '}
                <span itemProp="name">{siteConfig.creatorName}</span>
              </h2>
              <p className="text-sm leading-relaxed text-silver max-w-xl" itemProp="description">
                Creator &amp; developer behind{' '}
                <strong className="text-pearl font-medium">{siteConfig.parentBrand}</strong>. Reach out directly for feedback, PC builds, or bug reports — or buy me a chai if Thursday Music made your day better.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {contactItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    aria-label={item.ariaLabel}
                    className="neu-inset rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2.5 transition hover:border-[var(--border-strong)] group min-w-0"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon className={`h-4 w-4 shrink-0 ${item.iconClass}`} aria-hidden="true" />
                      <div className="min-w-0 leading-tight">
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-silver/80">
                          {item.label}
                        </span>
                        <span className={`block truncate text-xs font-medium ${item.valueClass}`}>
                          {item.value}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 text-silver/60 group-hover:text-pearl transition"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Column: Support Callout Panel */}
          <div className="lg:col-span-5 min-w-0 border-t lg:border-t-0 lg:border-l border-[var(--border-subtle)] pt-6 lg:pt-0 lg:pl-8 flex flex-col justify-center gap-4">
            <div className="space-y-1.5">
              <span className="block font-mono text-[11px] uppercase tracking-wider text-silver">
                Support Indie Development
              </span>
              <p className="text-xs sm:text-sm leading-relaxed text-silver">
                Independent, private, and ad-free. Support ongoing Android &amp; Desktop releases with a chai.
              </p>
            </div>

            <a
              href={siteConfig.links.buyMeAChaiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[var(--color-accent)] px-6 py-3.5 text-sm font-bold text-[var(--color-accent-ink)] hover:brightness-105 transition shadow-sm"
            >
              <Coffee className="h-4 w-4" aria-hidden="true" />
              <span>Buy Me a Chai</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            {siteConfig.links.buyMeAChaiHandle && (
              <p className="text-center font-mono text-[11px] text-silver/80">
                {siteConfig.links.buyMeAChaiHandle}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
