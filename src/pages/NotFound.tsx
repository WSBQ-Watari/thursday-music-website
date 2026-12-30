import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const NotFound: React.FC = () => {
  return (
    <main
      id="main-content"
      className="flex min-h-[70vh] items-center justify-center px-4 py-16 text-center"
    >
      <div className="neu-raised max-w-md rounded-3xl p-8 sm:p-10 space-y-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9CB2FF]">404 Error</p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-pearl">
          Page not found.
        </h1>
        <p className="text-sm sm:text-base text-silver">
          The page you are looking for does not exist or has moved.
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className="neu-btn-dimensional inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </main>
  );
};
