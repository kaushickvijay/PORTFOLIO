import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { navItems, profile } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';
import type { Theme } from '../hooks/useTheme';
import { ResumeButton } from './ResumeButton';

const SECTION_IDS = navItems.map((item) => item.id);

type Props = {
  theme: Theme;
  onToggleTheme: () => void;
};

export function Navbar({ theme, onToggleTheme }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1280) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[130] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-50">
        <div className="container-x pt-3 sm:pt-4">
          <nav
            aria-label="Primary"
            className={`relative flex h-16 items-center justify-between gap-3 rounded-2xl border px-4 transition-all duration-500 sm:px-5 ${
              scrolled || menuOpen
                ? 'border-line/10 bg-bg/70 shadow-soft backdrop-blur-xl'
                : 'border-transparent bg-transparent'
            }`}
          >
            {/* Brand */}
            <a
              href="#home"
              onClick={closeMenu}
              className="group flex shrink-0 items-center gap-2.5"
              aria-label={`${profile.name} — home`}
            >
              <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent2 font-display text-[11px] font-bold tracking-tight text-white shadow-glow-sm">
                {profile.monogram}
              </span>
              <span className="hidden flex-col leading-none min-[400px]:flex">
                <span className="font-display text-[15px] font-semibold tracking-tight">Kaushick Vijay</span>
                <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                  AI &amp; Data Science
                </span>
              </span>
            </a>

            {/* Desktop links */}
            <ul className="hidden items-center gap-0.5 xl:flex">
              {navItems.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`relative rounded-full px-3 py-2 text-[13px] font-medium transition-colors duration-300 ${
                        isActive ? 'text-text' : 'text-muted hover:text-text'
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          className="absolute inset-0 -z-10 rounded-full border border-accent/20 bg-accent/10"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleTheme}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line/10 bg-surface/60 text-muted transition hover:border-accent/40 hover:text-text"
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={theme}
                    initial={{ rotate: -70, opacity: 0, scale: 0.6 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 70, opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.2 }}
                    className="flex"
                  >
                    {theme === 'dark' ? (
                      <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
                    ) : (
                      <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
                    )}
                  </motion.span>
                </AnimatePresence>
              </button>

              <ResumeButton className="hidden sm:inline-flex" />

              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line/10 bg-surface/60 text-text transition hover:border-accent/40 xl:hidden"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
              >
                {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
              </button>
            </div>

            {/* Scroll progress */}
            <motion.span
              className="pointer-events-none absolute inset-x-4 bottom-0 h-[2px] origin-left rounded-full bg-gradient-to-r from-accent to-accent2"
              style={{ scaleX: progress }}
              aria-hidden="true"
            />
          </nav>
        </div>
      </header>

      {/* Mobile / tablet menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-bg/95 px-5 pb-8 pt-24 backdrop-blur-2xl xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <div className="container-x flex-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted">Navigate</p>
              <ul className="mt-4 divide-y divide-line/10 border-y border-line/10">
                {navItems.map((item, index) => {
                  const isActive = active === item.id;
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: -18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * index + 0.05, duration: 0.3 }}
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={closeMenu}
                        aria-current={isActive ? 'true' : undefined}
                        className="flex items-center justify-between py-3.5 font-display text-xl font-medium tracking-tight sm:text-2xl"
                      >
                        <span className={isActive ? 'text-gradient-accent' : 'text-text'}>{item.label}</span>
                        <span className="flex items-center gap-3 font-mono text-[11px] text-muted">
                          {String(index + 1).padStart(2, '0')}
                          <ArrowUpRight
                            className={`h-4 w-4 ${isActive ? 'text-accent2' : 'text-muted/60'}`}
                            aria-hidden="true"
                          />
                        </span>
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a href="#contact" onClick={closeMenu} className="btn btn-primary btn-sm">
                  Contact Me
                </a>
                <ResumeButton onClick={closeMenu} />
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost btn-sm"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <p className="mt-6 text-xs text-muted">{profile.email}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
