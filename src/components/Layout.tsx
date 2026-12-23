import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import {
  COURSES,
  LEGAL_CONTENT,
  NAV_ITEMS,
  SITE_INFO,
  type RoutePath,
} from '../data/siteData';
import { CubeLogoMark, WhatsAppIcon } from './Icons';

interface LayoutProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath, query?: string) => void;
  children: React.ReactNode;
}

export function Layout({ currentPath, onNavigate, children }: LayoutProps) {
  const [scrolled, setScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [legalKey, setLegalKey] = useState<'privacy' | 'terms' | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      setScrolled(y > 12);
      setShowBackToTop(y > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen || legalKey ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen, legalKey]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLegalKey(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNav = (path: RoutePath, query?: string) => {
    setMobileOpen(false);
    onNavigate(path, query);
  };

  return (
    <div className="min-h-screen flex flex-col bg-page text-ink">
      {/* Top Utility Bar (non-sticky for clean mobile viewport budget) */}
      <div className="bg-navy-deep text-white/80 text-[0.8rem] py-2 border-b border-white/10">
        <div className="max-w-[1220px] mx-auto px-5 md:px-6 flex flex-col md:flex-row md:items-center justify-between gap-1.5 md:gap-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-orange shrink-0" aria-hidden="true" />
              <span>{SITE_INFO.shortAddress}</span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-orange shrink-0" aria-hidden="true" />
              <span>{SITE_INFO.hoursShort}</span>
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-orange shrink-0" aria-hidden="true" />
              <span>{SITE_INFO.phoneDisplay}</span>
            </a>
            <a
              href={SITE_INFO.emailHref}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-orange shrink-0" aria-hidden="true" />
              <span>{SITE_INFO.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Navigation Header */}
      <header
        className={`sticky top-0 z-40 bg-[#0a1220] border-b border-white/10 transition-shadow duration-200 ${
          scrolled ? 'shadow-[var(--shadow-hero)]' : ''
        }`}
      >
        <div className="max-w-[1220px] mx-auto px-4 sm:px-5 md:px-6 h-[76px] md:h-[82px] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => handleNav('/')}
            aria-label="Cube Tutorials Home"
            className="inline-flex items-center shrink-0 py-1.5 rounded-md focus-visible:outline-2 focus-visible:outline-orange focus-visible:outline-offset-2"
          >
            <CubeLogoMark className="w-[168px] sm:w-[196px] lg:w-[210px] xl:w-[228px]" />
          </button>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-0.5 xl:gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleNav(item.path)}
                  className={`px-2.5 xl:px-3 py-2 rounded-lg text-[0.86rem] xl:text-[0.88rem] font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-orange ${
                    active
                      ? 'text-orange bg-orange/15'
                      : 'text-white/85 hover:text-white hover:bg-white/10'
                  }`}
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('/demo-class')}
              className="hidden sm:inline-flex items-center justify-center bg-orange hover:bg-orange-hover text-white font-semibold text-[0.84rem] px-4 py-2.5 rounded-lg whitespace-nowrap shrink-0 transition-all shadow-[var(--shadow-orange)] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Book Free Demo
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden w-11 h-11 rounded-lg bg-white/10 text-white inline-flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0a1220] flex flex-col overflow-y-auto lg:hidden"
          aria-label="Mobile Navigation"
        >
          <div className="px-4 sm:px-5 h-[76px] flex items-center justify-between border-b border-white/10 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('/')}
              aria-label="Cube Tutorials Home"
              className="inline-flex items-center py-1 rounded-md focus-visible:outline-2 focus-visible:outline-orange"
            >
              <CubeLogoMark className="w-[168px] sm:w-[196px]" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="w-11 h-11 rounded-lg bg-white/10 text-white inline-flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-5 flex flex-col gap-1.5 flex-1">
            {NAV_ITEMS.map((item) => {
              const active = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleNav(item.path)}
                  className={`text-left w-full px-4 py-3 rounded-lg text-[1rem] font-semibold transition-colors ${
                    active
                      ? 'text-orange bg-orange/15'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {item.mobileLabel}
                </button>
              );
            })}
            <div className="mt-4 pt-4 border-t border-white/12 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => handleNav('/demo-class')}
                className="w-full inline-flex items-center justify-center gap-2 bg-orange hover:bg-orange-hover text-white font-semibold py-3.5 px-5 rounded-lg shadow-[var(--shadow-orange)]"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Book a Free Demo Class
              </button>
              <a
                href={SITE_INFO.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 border border-white/25 text-white font-semibold py-3 px-5 rounded-lg hover:bg-white/10"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                <Phone className="w-4 h-4 text-orange" aria-hidden="true" />
                Call {SITE_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-[#0a1220] text-white/78 pt-16 pb-7">
        <div className="max-w-[1220px] mx-auto px-5 md:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.85fr_0.95fr_1.25fr] gap-10 pb-12 border-b border-white/10">
            <div>
              <button
                type="button"
                onClick={() => handleNav('/')}
                aria-label="Cube Tutorials Home"
                className="inline-flex items-center mb-4 py-1 focus-visible:outline-2 focus-visible:outline-orange rounded"
              >
                <CubeLogoMark className="w-[180px] sm:w-[204px] lg:w-[224px]" />
              </button>
              <p className="text-[0.92rem] leading-relaxed text-white/76 mb-5 max-w-[320px]">
                Ahmedabad&apos;s 100% offline coaching institute for JEE, NEET,
                GUJCET, and Class IX–XII Science. Small batches of 25–27
                students with dedicated subject heads.
              </p>
              <button
                type="button"
                onClick={() => handleNav('/demo-class')}
                className="inline-flex items-center justify-center bg-orange hover:bg-orange-hover text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-all shadow-[var(--shadow-orange)]"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Book a Free Demo Class
              </button>
            </div>

            <div>
              <h4 className="text-white text-[1rem] font-bold mb-4">Quick Links</h4>
              <ul className="flex flex-col gap-2.5 text-[0.92rem]">
                {NAV_ITEMS.filter((item) => item.path !== '/contact').map((item) => (
                  <li key={item.path}>
                    <button
                      type="button"
                      onClick={() => handleNav(item.path)}
                      className="text-white/76 hover:text-orange transition-colors"
                    >
                      {item.mobileLabel}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white text-[1rem] font-bold mb-4">Our Courses</h4>
              <ul className="flex flex-col gap-2.5 text-[0.92rem]">
                {COURSES.map((course) => (
                  <li key={course.id}>
                    <button
                      type="button"
                      onClick={() =>
                        handleNav('/courses', `category=${course.category}`)
                      }
                      className="text-white/76 hover:text-orange transition-colors text-left"
                    >
                      {course.shortTitle}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white text-[1rem] font-bold mb-4">
                Contact &amp; Timings
              </h4>
              <div className="flex flex-col gap-3 text-[0.9rem]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-orange mt-1 shrink-0" aria-hidden="true" />
                  <span>{SITE_INFO.fullAddress}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-orange shrink-0" aria-hidden="true" />
                  <a
                    href={SITE_INFO.phoneHref}
                    className="hover:text-white transition-colors tabular-nums"
                  >
                    {SITE_INFO.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <WhatsAppIcon className="w-4 h-4 text-orange shrink-0" />
                  <a
                    href={SITE_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors tabular-nums"
                  >
                    WhatsApp: {SITE_INFO.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-orange shrink-0" aria-hidden="true" />
                  <a
                    href={SITE_INFO.emailHref}
                    className="hover:text-white transition-colors"
                  >
                    {SITE_INFO.email}
                  </a>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-orange mt-1 shrink-0" aria-hidden="true" />
                  <span>
                    Mon–Sat: 12 PM – 8 PM
                    <br />
                    Sun: 10 AM – 2 PM
                  </span>
                </div>
                <a
                  href={SITE_INFO.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-orange font-semibold text-[0.88rem] mt-1 hover:underline"
                >
                  Get Google Maps Directions
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[0.84rem] text-white/60">
            <p>© 2009–2026 Cube Tutorials, South Bopal, Ahmedabad. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setLegalKey('privacy')}
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalKey('terms')}
                className="hover:text-white transition-colors"
              >
                Terms &amp; Conditions
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Legal Modal */}
      {legalKey && (
        <div
          className="fixed inset-0 z-50 bg-navy-deep/75 flex items-center justify-center p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={() => setLegalKey(null)}
        >
          <div
            className="bg-white rounded-[18px] max-w-[620px] w-full max-h-[85vh] overflow-y-auto p-7 md:p-8 relative shadow-[var(--shadow-hero)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLegalKey(null)}
              aria-label="Close dialog"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-light-blue text-navy inline-flex items-center justify-center hover:bg-subtle transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <h3
              id="legal-modal-title"
              className="text-xl font-bold text-navy mb-4 pr-8"
            >
              {LEGAL_CONTENT[legalKey].title}
            </h3>
            <div className="space-y-3 text-muted text-[0.95rem] leading-relaxed">
              {LEGAL_CONTENT[legalKey].paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Back to Top */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className={`fixed right-5 md:right-7 bottom-20 md:bottom-[94px] z-30 w-11 h-11 rounded-full bg-navy text-white border border-white/15 inline-flex items-center justify-center shadow-[var(--shadow-elevated)] hover:bg-orange transition-all duration-200 ${
          showBackToTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-2.5 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-4 h-4" />
      </button>

      {/* Floating WhatsApp Action */}
      <a
        href={SITE_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Cube Tutorials on WhatsApp"
        className="group fixed right-4 md:right-6 bottom-4 md:bottom-6 z-30 w-13 h-13 md:w-14 md:h-14 rounded-full bg-whatsapp hover:bg-whatsapp-hover text-white inline-flex items-center justify-center whatsapp-pulse transition-transform hover:scale-105"
      >
        <span
          className="hidden md:block absolute right-16 bg-navy text-white text-xs font-semibold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 translate-x-1.5 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all shadow-[var(--shadow-card)]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Chat with us
        </span>
        <WhatsAppIcon className="w-6 h-6 md:w-7 md:h-7" />
      </a>
    </div>
  );
}
