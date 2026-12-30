import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { siteConfig } from '../config/site';

export const Privacy: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <main id="main-content" className="pt-8 sm:pt-12 pb-16 sm:pb-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link
          to="/"
          className="neu-btn inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-silver"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Thursday Music</span>
        </Link>

        <header className="mt-8 pb-8 border-b border-[var(--border-subtle)]">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#36D6C3]">
            Legal Documentation
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-pearl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-silver">
            Applies to {siteConfig.brandName} and its official website by {siteConfig.parentBrand}.
          </p>
        </header>

        <div className="mt-8 neu-raised rounded-3xl p-6 sm:p-8 space-y-7 text-sm sm:text-[15px] leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-pearl">1. Overview</h2>
            <p className="text-silver">
              {siteConfig.parentBrand} respects your privacy and designs {siteConfig.brandName} with minimal data collection in mind. This policy describes what information is processed when you visit this website or use official releases of the Android application.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-pearl">2. Website Information</h2>
            <p className="text-silver">
              This static product website does not sell visitor information or run third-party advertising trackers. When release metadata is configured to fetch from GitHub Releases, your browser makes a direct request to GitHub’s public API solely to display version and download links.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-pearl">3. Application Preferences &amp; Playback</h2>
            <p className="text-silver">
              Visual appearance settings, animation preferences, haptic feedback toggles, and local player states are intended to remain under your control on your Android device. Where network requests are required to stream audio, resolve lyrics, or fetch recommendations, only the technical data necessary to fulfill those requests is transmitted.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-pearl">4. Third-Party Services</h2>
            <p className="text-silver">
              If you choose to download releases via an external host such as GitHub Releases or share Snap cards to external social applications, your interactions with those platforms are governed by their respective privacy policies.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-pearl">5. Contact</h2>
            <p className="text-silver">
              {siteConfig.links.contactEmail ? (
                <>
                  For privacy inquiries, contact {siteConfig.parentBrand} at{' '}
                  <a
                    href={`mailto:${siteConfig.links.contactEmail}`}
                    className="text-[#36D6C3] underline underline-offset-4"
                  >
                    {siteConfig.links.contactEmail}
                  </a>
                  .
                </>
              ) : (
                'An official privacy contact email can be configured in src/config/site.ts before public launch.'
              )}
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};
