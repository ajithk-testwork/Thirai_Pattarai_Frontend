import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { BRAND_LOGO_URL, PRIMARY_NAV_ITEMS } from '../../data/navigation';
import { ResilientImage } from '../ui/ResilientImage';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      id="site-navbar"
      className={`fixed top-0 inset-x-0 z-50 bg-pure-white/95 backdrop-blur-md border-b border-supporting-border transition-shadow duration-200 ${
        scrolled ? 'shadow-[0_6px_24px_-12px_rgba(34,37,43,0.12)]' : ''
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-gutter-xl h-20 flex items-center justify-between gap-gutter-lg">
        {/* Left: Original Logo entering from left */}
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="shrink-0"
        >
          <Link
            to="/"
            className="inline-flex items-center py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-muted-blue"
            aria-label="Thirai Pattarai Home"
          >
            <ResilientImage
              src={BRAND_LOGO_URL}
              alt="Thirai Pattarai — Karkka Kasadara"
              priority
              className="h-10 md:h-11 w-auto object-contain"
              fallbackLabel="Thirai Pattarai"
            />
          </Link>
        </motion.div>

        {/* Center: Staggered NavLink Items */}
        <nav className="hidden lg:flex items-center gap-gutter-xl" aria-label="Primary Navigation">
          {PRIMARY_NAV_ITEMS.map((item, idx) => (
            <motion.div
              key={item.to}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.38,
                delay: 0.08 + idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `nav-link font-label text-label-md uppercase transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'is-active text-muted-blue'
                      : 'text-charcoal hover:text-muted-blue'
                  }`
                }
              >
                {item.label}
              </NavLink>
            </motion.div>
          ))}
        </nav>

        {/* Right: CTA entering from right + Mobile Toggle */}
        <div className="flex items-center gap-gutter-md shrink-0">
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              to="/admissions"
              className="group hidden sm:inline-flex items-center justify-center gap-2 px-gutter-lg py-3 bg-muted-blue text-pure-white rounded-sm uppercase font-label text-label-md hover:bg-charcoal transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              <span>Join the Academy</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </motion.div>

          <button
            id="mobile-menu-toggle"
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu-drawer"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-supporting-border text-charcoal hover:border-muted-blue hover:text-muted-blue transition-colors cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                >
                  <Menu className="w-5 h-5" aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Full-width Mobile Navigation Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed top-20 inset-x-0 bottom-0 h-[calc(100vh-5rem)] bg-pure-white border-t border-supporting-border px-gutter-lg py-gutter-xl flex flex-col justify-between overflow-y-auto z-40"
          >
            <nav className="flex flex-col gap-gutter-lg" aria-label="Mobile Navigation">
              {PRIMARY_NAV_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.24,
                    delay: 0.04 * idx,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block py-1 font-title text-headline-sm transition-colors ${
                        isActive
                          ? 'text-muted-blue'
                          : 'text-charcoal hover:text-muted-blue'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <span className="inline-flex items-center gap-3">
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="font-label text-label-sm uppercase text-muted-blue">
                            · Active
                          </span>
                        )}
                      </span>
                    )}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.22 }}
              className="pt-gutter-lg border-t border-supporting-border"
            >
              <Link
                to="/admissions"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 px-gutter-lg py-4 bg-muted-blue text-pure-white rounded-sm font-label text-label-md uppercase hover:bg-charcoal transition-colors"
              >
                <span>Join the Academy</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
