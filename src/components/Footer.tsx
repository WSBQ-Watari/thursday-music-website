import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { siteConfig } from '../config/site';
import brandLogoImg from '../assets/logo.jpg';

export const Footer: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleAnchor = (href: string) => {
    const id = href.replace('#', '');
    if (location.pathname !== '/') {
      navigate(`/${href}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-[var(--bg-base)] text-pearl border-t border-[var(--border-subtle)] pt-14 pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 pb-8 border-b border-[var(--border-subtle)] text-left">
          <div className="space-y-3">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img
                src={brandLogoImg}
                alt="Thursday Music Logo"
                className="h-7 w-7 rounded-md object-cover border border-[var(--border-subtle)]"
              />
              <span className="font-display text-base font-bold tracking-[-0.02em] text-pearl">
                Thursday Music
              </span>
            </Link>
            <p className="text-xs text-silver leading-relaxed max-w-xs">
              Developed by {siteConfig.creatorName} under {siteConfig.parentBrand}. Built for listeners who care about sound and design.
            </p>
          </div>

          <nav className="flex flex-col gap-2 text-xs" aria-label="Explore">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-silver mb-1">
              Product
            </h3>
            <a
              href="#experience"
              onClick={(e) => {
                e.preventDefault();
                handleAnchor('#experience');
              }}
              className="text-silver hover:text-pearl transition w-fit"
            >
              Screens
            </a>
            <a
              href="#features"
              onClick={(e) => {
                e.preventDefault();
                handleAnchor('#features');
              }}
              className="text-silver hover:text-pearl transition w-fit"
            >
              Features
            </a>
            <Link to="/download" className="text-silver hover:text-pearl transition w-fit">
              Download v1.3.3
            </Link>
            <Link to="/releases" className="text-silver hover:text-pearl transition w-fit">
              Release Notes
            </Link>
          </nav>

          <nav className="flex flex-col gap-2 text-xs" aria-label="Connect">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-silver mb-1">
              Connect
            </h3>
            {siteConfig.links.instagramUrl && (
              <a
                href={siteConfig.links.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-silver hover:text-pearl transition w-fit"
              >
                Instagram ({siteConfig.links.instagramHandle})
              </a>
            )}
            {siteConfig.links.whatsappUrl && (
              <a
                href={siteConfig.links.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-silver hover:text-pearl transition w-fit"
              >
                WhatsApp ({siteConfig.links.whatsappDisplay})
              </a>
            )}
            {siteConfig.links.contactEmail && (
              <a
                href={`mailto:${siteConfig.links.contactEmail}`}
                className="text-silver hover:text-pearl transition w-fit"
              >
                {siteConfig.links.contactEmail}
              </a>
            )}
            <a
              href={siteConfig.links.buyMeAChaiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-accent)] hover:underline transition w-fit font-medium"
            >
              Buy Me a Chai
            </a>
          </nav>

          <nav className="flex flex-col gap-2 text-xs" aria-label="Legal">
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-silver mb-1">
              Legal
            </h3>
            <Link to="/privacy" className="text-silver hover:text-pearl transition w-fit">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-silver hover:text-pearl transition w-fit">
              Terms
            </Link>
            {siteConfig.links.githubUrl && (
              <a
                href={siteConfig.links.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-silver hover:text-pearl transition w-fit"
              >
                GitHub ({siteConfig.links.githubHandle})
              </a>
            )}
          </nav>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-silver">
          <p>
            © {new Date().getFullYear()} {siteConfig.parentBrand} · Developed by {siteConfig.creatorName}
          </p>
          <p className="font-mono text-[11px] text-silver/70">thursdaymusic.vercel.app</p>
        </div>
      </div>
    </footer>
  );
};
