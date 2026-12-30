import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { DownloadSection } from '../components/DownloadSection';

interface DownloadPageProps {
  isLatestRoute?: boolean;
}

export const DownloadPage: React.FC<DownloadPageProps> = ({ isLatestRoute = false }) => {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [isLatestRoute]);

  return (
    <main id="main-content" className="pt-8 sm:pt-12 pb-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 mb-4">
        <Link
          to="/"
          className="neu-btn inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-silver hover:text-pearl transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </div>
      <DownloadSection isLatestRoute={isLatestRoute} />
    </main>
  );
};
