import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { trackEvent } from '../../lib/analytics';
import { IconClose, IconMenu } from '../ui/CustomSvgIcons';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenSignIn: () => void;
  onOpenGetStarted: () => void;
  onOpenEarlyAccess: () => void;
}

const NAV_LINKS = [
  { label: 'Health Intelligence', path: '/#intelligence' },
  { label: 'Vision', path: '/#vision' },
  { label: 'About', path: '/about' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Contact', path: '/contact' },
];

function isPlainLeftClick(e: React.MouseEvent<HTMLAnchorElement>): boolean {
  return (
    e.button === 0 &&
    !e.metaKey &&
    !e.ctrlKey &&
    !e.altKey &&
    !e.shiftKey &&
    (!e.currentTarget.target || e.currentTarget.target === '_self')
  );
}

export function Navbar({ currentPath, onNavigate, onOpenEarlyAccess }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => { if (window.innerWidth >= 1024) setMobileOpen(false); };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (link: { label: string; path: string }, e?: React.MouseEvent<HTMLAnchorElement>) => {
    if (e && !isPlainLeftClick(e)) {
      return;
    }
    if (e) {
      e.preventDefault();
    }
    setMobileOpen(false);
    trackEvent('nav_link_click', { link_name: link.label, destination: link.path });
    onNavigate(link.path);
  };

  return (
    <header
      role="banner"
      className={`fixed top-0 left-0 right-0 z-40 border-b border-border bg-white/95 backdrop-blur-md transition-shadow duration-200 ${
        scrolled || mobileOpen ? 'shadow-xs' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[76px]">

          {/* Logo */}
          <a
            href="/"
            onClick={(e) => {
              if (!isPlainLeftClick(e)) return;
              e.preventDefault();
              trackEvent('nav_link_click', { link_name: 'home_logo', destination: '/' });
              onNavigate('/');
            }}
            className="flex items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label="AarogyaDamu home"
          >
            <img src="/brand/primary_horizontal_outlined.svg" alt="AarogyaDamu" width="220" height="69" className="h-14 w-auto sm:h-16" />
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map(link => {
              const isActive = currentPath === link.path;
              return (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => handleNavClick(link, e)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isActive
                      ? 'text-foreground bg-surface font-semibold nav-link-active'
                      : 'text-foreground-muted hover:text-foreground hover:bg-surface/50'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => {
                trackEvent('primary_cta_click', { cta_name: 'get_in_touch', location: 'navbar' });
                onOpenEarlyAccess();
              }}
              className="px-5 py-2.5 rounded-xl bg-foreground text-white text-sm font-semibold hover:bg-accent transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              aria-label="Get in Touch"
            >
              Get in Touch
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden min-h-11 min-w-11 p-2 rounded-lg text-foreground hover:bg-background transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            onClick={() => setMobileOpen(o => !o)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen
              ? <IconClose className="w-5 h-5" />
              : <IconMenu className="w-5 h-5" />
            }
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.22, ease: 'easeOut' }}
            id="mobile-navigation"
            className="lg:hidden overflow-hidden bg-white border-b border-border"
          >
            <nav className="px-4 py-4 space-y-1" aria-label="Mobile navigation">
              {NAV_LINKS.map(link => (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => handleNavClick(link, e)}
                  aria-current={currentPath === link.path ? 'page' : undefined}
                  className={`block w-full text-left px-3 py-3 text-sm font-medium text-foreground hover:text-accent rounded-xl hover:bg-background transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${currentPath === link.path ? 'bg-background font-semibold' : ''}`}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 pb-1">
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    trackEvent('primary_cta_click', { cta_name: 'get_in_touch', location: 'navbar_mobile' });
                    onOpenEarlyAccess();
                  }}
                  className="w-full py-3 rounded-xl bg-foreground text-white text-sm font-semibold hover:bg-accent transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                  Get in Touch
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
