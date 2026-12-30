import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Download, ExternalLink, Mail, MessageCircle, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../config/site';
import { panelTransition } from '../config/motion';
import { BrandLogo } from './BrandLogo';
import { ThemeToggle } from './ThemeToggle';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (href: string) => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={panelTransition}
          className="fixed inset-0 z-50 lg:hidden"
        >
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="glass-surface absolute inset-y-0 right-0 flex w-full max-w-xs flex-col border-y-0 border-r-0 p-6 shadow-2xl overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[var(--border-subtle)] shrink-0">
              <BrandLogo showSubBrand size="sm" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="neu-btn inline-flex h-9 w-9 items-center justify-center rounded-xl"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav aria-label="Mobile sections" className="mt-4 flex flex-col gap-2 shrink-0">
              {siteConfig.navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.href);
                  }}
                  className="neu-raised flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium text-pearl min-h-[44px]"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-silver" aria-hidden="true" />
                </a>
              ))}
            </nav>

            {/* Direct Creator & Support Links */}
            <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] space-y-2 shrink-0">
              <p className="text-[11px] font-mono uppercase tracking-wider text-silver">Direct Support &amp; Creator</p>
              
              {siteConfig.links.whatsappUrl && (
                <a
                  href={siteConfig.links.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neu-raised flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold text-[#25D366] border border-[#25D366]/30 min-h-[44px]"
                >
                  <span className="flex items-center gap-2">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp Service</span>
                  </span>
                  <span className="text-[10px] font-mono uppercase text-silver">Chat Only</span>
                </a>
              )}

              {siteConfig.links.instagramUrl && (
                <a
                  href={siteConfig.links.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neu-raised flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold text-[#FF5C8A] border border-[#FF5C8A]/30 min-h-[44px]"
                >
                  <span className="flex items-center gap-2">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                    </svg>
                    <span>{siteConfig.links.instagramHandle}</span>
                  </span>
                  <ExternalLink className="h-3 w-3 text-silver" aria-hidden="true" />
                </a>
              )}

              {siteConfig.links.contactEmail && (
                <a
                  href={`mailto:${siteConfig.links.contactEmail}`}
                  className="neu-raised flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-[#36D6C3] border border-[#36D6C3]/30 min-h-[44px]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span className="truncate">{siteConfig.links.contactEmail}</span>
                </a>
              )}
            </div>

            <div className="mt-auto space-y-3 pt-4 border-t border-[var(--border-subtle)] shrink-0">
              <ThemeToggle showLabel className="w-full justify-center py-2.5 min-h-[44px]" />

              <Link
                to="/download/latest"
                onClick={onClose}
                className="neu-btn-dimensional flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-bold min-h-[44px]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download APK</span>
              </Link>

              <div className="flex items-center justify-between text-xs text-silver px-1">
                <Link to="/privacy" onClick={onClose} className="hover:text-pearl py-1">
                  Privacy Policy
                </Link>
                <Link to="/terms" onClick={onClose} className="hover:text-pearl py-1">
                  Terms
                </Link>
              </div>

              <p className="text-[11px] text-center text-silver/75 pt-1">
                Crafted by <strong className="text-pearl">{siteConfig.creatorName}</strong> • Thursday AI
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
