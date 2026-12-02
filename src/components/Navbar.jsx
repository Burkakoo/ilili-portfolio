import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Download } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import ThemeToggle from './ThemeToggle';
import { PROFILE } from '../data/projects';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 h-16 md:h-20 w-full border-b border-border-subtle bg-bg-surface/90 backdrop-blur-md transition-colors duration-200">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-5 md:px-10 lg:px-20">
          {/* Left: Wordmark */}
          <Link
            to="/"
            className="font-serif text-lg md:text-xl font-semibold tracking-[0.06em] text-text-primary transition-colors hover:text-accent-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold rounded-sm"
          >
            {PROFILE.wordmark}
          </Link>

          {/* Center: Desktop Nav Links */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative py-1.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold rounded-sm ${
                    isActive
                      ? 'text-text-primary'
                      : 'text-text-secondary hover:text-text-primary'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-underline"
                        className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-accent-gold"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right: Theme Toggle + Download CV */}
          <div className="flex items-center gap-2 md:gap-4">
            <ThemeToggle />

            <a
              href={PROFILE.cvUrl}
              download="Ilili_Tajudin_Portfolio.pdf"
              className="hidden md:inline-flex items-center gap-2 rounded-lg border border-border-subtle px-5 py-2.5 text-sm font-medium text-text-primary transition-all duration-200 hover:border-accent-gold hover:text-accent-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
            >
              <span>Download CV</span>
            </a>

            {/* Mobile Hamburger Button (min 44x44px touch target) */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-text-primary transition-colors hover:bg-bg-surface-alt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold md:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs"
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.25, ease: 'easeOut' }}
              aria-label="Mobile Navigation"
              className="fixed right-0 top-0 bottom-0 flex w-72 max-w-[85vw] flex-col border-l border-border-subtle bg-bg-surface p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                <span className="font-serif text-base font-semibold tracking-[0.06em] text-text-primary">
                  {PROFILE.wordmark}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-text-primary hover:bg-bg-surface-alt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-2">
                {NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex min-h-[44px] items-center rounded-lg px-4 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-bg-surface-alt text-accent-gold border-l-2 border-accent-gold'
                          : 'text-text-primary hover:bg-bg-surface-alt'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>

              <div className="mt-auto border-t border-border-subtle pt-6">
                <a
                  href={PROFILE.cvUrl}
                  download="Ilili_Tajudin_Portfolio.pdf"
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-accent-gold px-5 py-3 text-sm font-semibold text-white dark:text-[#121212] transition-colors hover:bg-accent-gold-hover"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
                <p className="mt-4 text-xs text-text-secondary">
                  {PROFILE.title} · {PROFILE.location}
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
