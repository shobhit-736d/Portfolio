import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { navItems, personal } from '../../data/personal';
import type { Theme } from '../../hooks/useTheme';
import { EDITORIAL_EASE } from '../../lib/motion';

interface NavbarProps {
  activeSection: string;
  theme: Theme;
  onToggleTheme: () => void;
}

export function Navbar({ activeSection, theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-border-token bg-bg/92 backdrop-blur-md'
          : 'border-b border-transparent bg-bg'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:h-[72px] lg:px-12">
        {/* Brand */}
        <a
          href="#home"
          className="font-display text-[17px] font-semibold tracking-[-0.025em] text-fg transition-colors hover:text-accent"
          aria-label="Shobhit Yadav — back to top"
        >
          {personal.name}
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          <ul className="flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative py-1 font-sans text-[14px] transition-colors duration-200 ${
                      isActive ? 'font-semibold text-fg' : 'font-medium text-fg-soft hover:text-fg'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-indicator"
                        transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                        aria-hidden="true"
                        className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-terracotta"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <span className="h-4 w-px bg-border-token" aria-hidden="true" />

          <div className="flex items-center gap-4">
            <a
              href={personal.resumeUrl}
              download={personal.resumeFileName}
              className="inline-flex items-center gap-1.5 font-sans text-[13.5px] font-semibold text-fg-soft transition-colors hover:text-accent"
            >
              <span>Resume</span>
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'
              }
              title={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-border-token text-fg-soft transition-colors hover:border-border-strong hover:bg-surface hover:text-fg"
            >
              {theme === 'light' ? (
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'
            }
            className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-border-token text-fg-soft transition-colors hover:bg-surface hover:text-fg"
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-border-token text-fg transition-colors hover:bg-surface"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Subtle scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="pointer-events-none h-[2px] w-full origin-left bg-accent/80"
      />

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border-token bg-bg lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto max-w-[1280px] px-5 pt-4 pb-8 sm:px-8"
            >
              <ul className="divide-y divide-border-token">
                {navItems.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={handleLinkClick}
                        aria-current={isActive ? 'true' : undefined}
                        className={`flex items-center justify-between py-4 transition-colors ${
                          isActive ? 'text-accent' : 'text-fg hover:text-accent'
                        }`}
                      >
                        <span className="font-display text-[24px] font-semibold leading-none tracking-[-0.02em]">
                          {item.label}
                        </span>
                        <span className="font-mono text-[11.5px] text-terracotta">
                          0{idx + 1}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border-token pt-6">
                <a
                  href={personal.resumeUrl}
                  download={personal.resumeFileName}
                  onClick={handleLinkClick}
                  className="inline-flex items-center gap-2 rounded-[3px] border border-accent bg-accent px-5 py-3 font-sans text-[14px] font-semibold text-accent-fg transition-colors hover:bg-accent-hover"
                >
                  <span>Download Resume</span>
                  <Download className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={`mailto:${personal.email}`}
                  className="font-mono text-[12px] text-fg-soft editorial-underline"
                >
                  {personal.email}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
