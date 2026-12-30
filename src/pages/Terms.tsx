import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { siteConfig } from '../config/site';

export const Terms: React.FC = () => {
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
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#7564FF]">
            Legal Documentation
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-pearl">
            Terms and Conditions
          </h1>
          <p className="mt-3 text-sm text-silver">
            Terms governing access to {siteConfig.brandName} by {siteConfig.parentBrand}.
          </p>
        </header>

        <div className="mt-8 neu-raised rounded-3xl p-6 sm:p-8 space-y-7 text-sm sm:text-[15px] leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-pearl">1. Acceptance of Terms</h2>
            <p className="text-silver">
              By accessing this website or downloading official builds of {siteConfig.brandName}, you agree to these Terms and Conditions. If you do not agree, please discontinue use of the website and application.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-pearl">2. Application Distribution</h2>
            <p className="text-silver">
              Official Android APK packages are provided solely through verified download links published by {siteConfig.parentBrand}. You are responsible for ensuring your device meets stated Android compatibility requirements and for verifying checksums when provided.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-pearl">3. Acceptable Use &amp; Content</h2>
            <p className="text-silver">
              {siteConfig.brandName} is provided for personal, non-commercial listening. You agree not to reverse-engineer, redistribute modified binaries as official releases, or misuse third-party media sources in violation of applicable laws.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-pearl">4. Intellectual Property</h2>
            <p className="text-silver">
              The {siteConfig.brandName} and {siteConfig.parentBrand} names, logos, visual designs, and website materials remain the property of {siteConfig.parentBrand}. Album artwork and audio content remain the property of their respective rights holders.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-bold text-pearl">5. Disclaimer</h2>
            <p className="text-silver">
              {siteConfig.brandName} is provided on an “as is” and “as available” basis. Features marked as upcoming are subject to change and are not guaranteed for any specific release date.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};
