import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { SeasonProvider } from './context/SeasonContext';
import { HolidayAtmosphere } from './components/HolidayAtmosphere';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { DownloadPage } from './pages/DownloadPage';
import { ReleasesPage } from './pages/ReleasesPage';
import { Privacy } from './pages/Privacy';
import { Terms } from './pages/Terms';
import { NotFound } from './pages/NotFound';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <SeasonProvider>
        <MotionConfig reducedMotion="user">
          <BrowserRouter>
            <div className="min-h-screen flex flex-col bg-void text-pearl transition-colors duration-500 overflow-x-clip w-full relative">
              <HolidayAtmosphere />
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#7564FF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
              >
                Skip to main content
              </a>
              <Navbar />
              <div className="flex-1 w-full min-w-0">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/download" element={<DownloadPage />} />
                  <Route path="/download/latest" element={<DownloadPage isLatestRoute />} />
                  <Route path="/releases" element={<ReleasesPage />} />
                  <Route path="/privacy" element={<Privacy />} />
                  <Route path="/terms" element={<Terms />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </div>
              <Footer />
            </div>
          </BrowserRouter>
        </MotionConfig>
      </SeasonProvider>
    </ThemeProvider>
  );
};

export default App;
