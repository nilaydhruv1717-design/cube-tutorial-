import React, { useEffect, useRef, useState } from 'react';
import { ChevronRight, GraduationCap } from 'lucide-react';
import type { RoutePath } from '../data/siteData';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function SmartImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-navy via-navy-secondary to-[#1F3963] text-white/80 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <GraduationCap className="w-10 h-10 mb-2 text-orange" />
        <span className="text-sm font-medium">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function Reveal({
  children,
  className = '',
  immediate = false,
}: {
  children: React.ReactNode;
  className?: string;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) return;
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  return (
    <div
      ref={ref}
      className={`${immediate ? '' : 'reveal-base'} ${visible ? 'reveal-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

export function StatCounter({
  target,
  start = 0,
  suffix = '',
}: {
  target: number;
  start?: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(target);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const prefersReduced = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const duration = 900;
          const startTime = performance.now();

          const step = (now: number) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(start + (target - start) * eased));
            if (progress < 1) {
              requestAnimationFrame(step);
            }
          };

          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [start, target]);

  return (
    <div
      ref={ref}
      className="font-extrabold text-[1.55rem] leading-tight text-navy tabular-nums"
      style={{ fontFamily: 'var(--font-heading)' }}
    >
      {value}
      {suffix}
    </div>
  );
}

export function PageBanner({
  currentPage,
  title,
  subtitle,
  onNavigate,
}: {
  currentPage: string;
  title: string;
  subtitle: string;
  onNavigate: (path: RoutePath) => void;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy to-navy-secondary text-white py-14 md:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -bottom-20 w-80 h-80 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 118, 40, 0.16) 0%, transparent 70%)',
        }}
      />
      <div className="relative z-10 max-w-[1220px] mx-auto px-5 md:px-6">
        <div className="flex items-center gap-2 text-sm text-white/70 mb-3.5">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="hover:text-white transition-colors"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{currentPage}</span>
        </div>
        <h1 className="text-white text-[clamp(2rem,3.6vw,2.85rem)] font-bold leading-[1.18] mb-3">
          {title}
        </h1>
        <p className="text-[1.05rem] text-white/82 max-w-[640px] leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
}

export function CtaBanner({
  title,
  description,
  primaryLabel,
  onPrimary,
  secondaryLabel,
  secondaryHref,
  onSecondary,
  secondaryIcon,
}: {
  title: string;
  description: string;
  primaryLabel: string;
  onPrimary: () => void;
  secondaryLabel?: string;
  secondaryHref?: string;
  onSecondary?: () => void;
  secondaryIcon?: React.ReactNode;
}) {
  return (
    <div className="bg-gradient-to-br from-navy to-[#1F3963] text-white rounded-[24px] p-8 md:p-12 lg:px-14 flex flex-col lg:flex-row lg:items-center justify-between gap-7">
      <div>
        <h2 className="text-white text-[clamp(1.55rem,2.7vw,2.15rem)] font-bold leading-tight mb-2.5">
          {title}
        </h2>
        <p className="text-white/82 max-w-[560px] text-[1rem]">{description}</p>
      </div>
      <div className="flex flex-wrap gap-3.5 shrink-0">
        <button
          type="button"
          onClick={onPrimary}
          className="inline-flex items-center justify-center gap-2.5 bg-orange hover:bg-orange-hover text-white font-semibold px-7 py-3.5 rounded-lg transition-all whitespace-nowrap shadow-[var(--shadow-orange)] hover:-translate-y-0.5"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {primaryLabel}
        </button>
        {secondaryLabel && secondaryHref && (
          <a
            href={secondaryHref}
            className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/30 hover:border-white font-semibold px-6 py-3.5 rounded-lg transition-all whitespace-nowrap"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {secondaryIcon}
            {secondaryLabel}
          </a>
        )}
        {secondaryLabel && !secondaryHref && onSecondary && (
          <button
            type="button"
            onClick={onSecondary}
            className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/30 hover:border-white font-semibold px-6 py-3.5 rounded-lg transition-all whitespace-nowrap"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {secondaryIcon}
            {secondaryLabel}
          </button>
        )}
      </div>
    </div>
  );
}

export function Eyebrow({
  children,
  dark = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] px-3.5 py-1.5 rounded-full mb-3.5 ${
        dark
          ? 'bg-orange/20 text-[#FF9457]'
          : 'bg-orange/12 text-orange'
      }`}
      style={{ fontFamily: 'var(--font-heading)' }}
    >
      {children}
    </span>
  );
}
