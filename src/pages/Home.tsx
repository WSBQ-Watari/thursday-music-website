import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { AppShowcase } from '../components/AppShowcase';
import { HighlightsSection } from '../components/HighlightsSection';
import { DownloadSection } from '../components/DownloadSection';
import { SupportSection } from '../components/SupportSection';
import { FAQ } from '../components/FAQ';

export const Home: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [location.hash]);

  return (
    <main id="main-content">
      <Hero />
      <AppShowcase />
      <HighlightsSection />
      <DownloadSection compactHomeMode />
      <SupportSection />
      <FAQ />
    </main>
  );
};
