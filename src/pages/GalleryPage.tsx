import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Info, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem, type RoutePath } from '../data/siteData';
import { PageBanner, Reveal, SmartImage } from '../components/Common';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'classrooms', label: 'Classrooms' },
  { key: 'teaching', label: 'Teaching Sessions' },
  { key: 'mentoring', label: 'Mentoring & Doubt Solving' },
  { key: 'environment', label: 'Institute Environment' },
] as const;

type GalleryFilter = (typeof FILTERS)[number]['key'];

export function GalleryPage({
  onNavigate,
}: {
  onNavigate: (path: RoutePath) => void;
}) {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems: GalleryItem[] =
    filter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const activeItem = activeIndex !== null ? visibleItems[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, visibleItems.length]);

  const handleFilterChange = (next: GalleryFilter) => {
    setFilter(next);
    setActiveIndex(null);
  };

  return (
    <div>
      <PageBanner
        currentPage="Gallery"
        title="Campus & Learning Gallery"
        subtitle="Click any photo to open a full-screen preview. Filter by category below."
        onNavigate={onNavigate}
      />

      <section className="bg-page py-16 md:py-20">
        <div className="max-w-[1220px] mx-auto px-5 md:px-6">
          <Reveal className="bg-light-blue border border-slate-300/80 rounded-[18px] px-6 py-4 mb-8 flex items-start gap-3">
            <Info className="w-4.5 h-4.5 text-orange mt-0.5 shrink-0" aria-hidden="true" />
            <p className="text-[0.9rem] text-ink leading-relaxed">
              <strong className="text-navy">Campus Preview Notice:</strong> The
              images below illustrate our classroom layout, teaching sessions,
              and study environment. Original campus photographs can be swapped
              in directly upon management update.
            </p>
          </Reveal>

          <div
            role="group"
            aria-label="Filter gallery"
            className="flex flex-wrap justify-center gap-2.5 mb-9"
          >
            {FILTERS.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => handleFilterChange(f.key)}
                  className={`px-5 py-2.5 rounded-full text-[0.88rem] font-semibold border transition-all whitespace-nowrap ${
                    active
                      ? 'bg-navy text-white border-navy'
                      : 'bg-white text-ink border-subtle hover:border-navy hover:text-navy'
                  }`}
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleItems.map((item, idx) => (
              <Reveal key={item.id}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="group relative w-full text-left rounded-[18px] overflow-hidden bg-navy-secondary aspect-[4/3] block shadow-[var(--shadow-card)] focus-visible:outline-2 focus-visible:outline-orange focus-visible:outline-offset-2"
                >
                  <SmartImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/25 to-transparent flex flex-col justify-end p-5 text-white">
                    <span className="text-[0.72rem] font-bold uppercase tracking-[0.06em] text-[#FFAD7D] mb-1">
                      {item.badge}
                    </span>
                    <div
                      className="font-semibold text-[0.98rem] leading-snug"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {item.caption}
                    </div>
                    <div className="text-[0.78rem] text-white/75 mt-0.5">
                      {item.note}
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-navy-deep/92 flex items-center justify-center p-4 md:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Image Preview"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-[920px] w-full bg-navy rounded-[18px] overflow-hidden border border-white/14 shadow-[var(--shadow-hero)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-3.5 right-3.5 z-10 w-10 h-10 rounded-full bg-navy/85 hover:bg-orange text-white inline-flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {visibleItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + visibleItems.length) %
                        visibleItems.length
                    )
                  }
                  aria-label="Previous image"
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-navy/85 hover:bg-orange text-white inline-flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % visibleItems.length)
                  }
                  aria-label="Next image"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-navy/85 hover:bg-orange text-white inline-flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <div className="bg-[#080E1B]">
              <SmartImage
                src={activeItem.image}
                alt={activeItem.alt}
                className="w-full max-h-[72vh] object-contain mx-auto"
              />
            </div>

            <div className="px-6 py-4 text-white flex items-center justify-between gap-4">
              <div>
                <strong
                  className="block text-[1rem]"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {activeItem.caption}
                </strong>
                <span className="text-[0.82rem] text-white/75">
                  {activeItem.badge} · {activeItem.note}
                </span>
              </div>
              <span className="text-xs text-white/60 tabular-nums shrink-0">
                {activeIndex + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
