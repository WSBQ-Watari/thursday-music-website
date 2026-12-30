import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { siteConfig } from '../config/site';
import { MobileMenu } from './MobileMenu';
import { ThemeToggle } from './ThemeToggle';
import brandLogoImg from '../assets/logo.jpg';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);

    if (href.startsWith('/')) {
      navigate(href);
      return;
    }

    const targetId = href.replace('#', '');
    if (location.pathname !== '/') {
      navigate(`/${href}`);
      return;
    }

    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 glass-surface border-x-0 border-t-0 border-b border-[var(--border-subtle)]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 sm:gap-4 px-3 sm:px-6 min-w-0">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            aria-label="Thursday Music Home"
            className="inline-flex items-center gap-2 sm:gap-2.5 min-w-0 shrink select-none"
          >
            <img
              src={brandLogoImg}
              alt="Thursday Music Logo"
              className="h-8 w-8 shrink-0 rounded-lg object-cover border border-[var(--border-strong)]"
            />
            <span className="font-display text-sm sm:text-base font-bold tracking-[-0.02em] text-pearl truncate">
              Thursday Music
            </span>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-silver"
          >
            {siteConfig.navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className="hover:text-pearl transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <ThemeToggle />

            {siteConfig.links.githubUrl && (
              <a
                href={siteConfig.links.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Thursday Music v1.3 GitHub Repository"
                title="GitHub · WSBQ-Watari/THURSDAY-MUSIC-1.3v"
                className="hidden sm:inline-flex btn-secondary h-9 w-9 items-center justify-center rounded-full"
              >
                <svg
                  className="h-4 w-4 text-pearl"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>
            )}

            <a
              href="#download"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#download');
              }}
              aria-label="Download Thursday Music for Android or Desktop"
              className="btn-primary inline-flex items-center gap-1.5 rounded-full px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap min-h-[38px]"
            >
              Download
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="btn-secondary inline-flex lg:hidden h-9 w-9 shrink-0 items-center justify-center rounded-full"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
        <div aria-hidden="true" className="seasonal-header-hairline h-px w-full opacity-75" />
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onNavigate={handleLinkClick}
      />
    </>
  );
};
