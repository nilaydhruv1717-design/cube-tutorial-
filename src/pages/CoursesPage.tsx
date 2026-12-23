import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { COURSES, type RoutePath } from '../data/siteData';
import { PageBanner, Reveal, SmartImage } from '../components/Common';

const FILTERS = [
  { key: 'all', label: 'All Courses' },
  { key: 'foundation', label: 'Class IX–X Foundation' },
  { key: 'science', label: 'Class XI–XII Science' },
  { key: 'jee', label: 'JEE Main & Advanced' },
  { key: 'neet', label: 'NEET' },
  { key: 'gujcet', label: 'GUJCET' },
] as const;

type CourseFilter = (typeof FILTERS)[number]['key'];

export function CoursesPage({
  initialCategory,
  onNavigate,
}: {
  initialCategory?: string | null;
  onNavigate: (path: RoutePath, query?: string) => void;
}) {
  const validInitial = FILTERS.some((f) => f.key === initialCategory)
    ? (initialCategory as CourseFilter)
    : 'all';
  const [filter, setFilter] = useState<CourseFilter>(validInitial);

  useEffect(() => {
    if (initialCategory && FILTERS.some((f) => f.key === initialCategory)) {
      setFilter(initialCategory as CourseFilter);
    } else if (!initialCategory) {
      setFilter('all');
    }
  }, [initialCategory]);

  const visibleCourses =
    filter === 'all'
      ? COURSES
      : COURSES.filter((course) => course.category === filter);

  return (
    <div>
      <PageBanner
        currentPage="Courses"
        title="Our Academic Programmes"
        subtitle="100% offline classroom coaching in batches of 25–27 students. Filter by programme below to explore subjects, benefits, and eligibility."
        onNavigate={onNavigate}
      />

      <section className="bg-page py-16 md:py-20">
        <div className="max-w-[1220px] mx-auto px-5 md:px-6">
          {/* Interactive Course Filter Bar */}
          <div
            role="group"
            aria-label="Filter courses"
            className="flex flex-wrap justify-center gap-2.5 mb-10"
          >
            {FILTERS.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {visibleCourses.map((course) => (
              <Reveal key={course.id}>
                <article className="group bg-white rounded-[18px] border border-subtle shadow-[var(--shadow-card)] overflow-hidden flex flex-col h-full transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)]">
                  <div className="relative aspect-[16/9] overflow-hidden bg-navy-secondary">
                    <SmartImage
                      src={course.image}
                      alt={course.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3.5 left-3.5 bg-navy text-white text-[0.74rem] font-bold px-3 py-1 rounded-full">
                      {course.suitableFor}
                    </span>
                  </div>
                  <div className="p-6 md:p-7 flex flex-col flex-1">
                    <h2 className="text-[1.3rem] font-bold text-navy mb-2">
                      {course.title}
                    </h2>
                    <p className="text-muted text-[0.95rem] leading-relaxed mb-3.5">
                      {course.detailSummary}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 text-[0.8rem] font-semibold text-navy/85 mb-4">
                      {course.subjects.map((subj, idx) => (
                        <span key={subj} className="inline-flex items-center gap-2">
                          {idx > 0 && (
                            <span aria-hidden="true" className="text-muted/60">
                              ·
                            </span>
                          )}
                          {subj}
                        </span>
                      ))}
                    </div>
                    <ul className="space-y-2.5 mb-5 text-[0.93rem]">
                      {course.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="w-4.5 h-4.5 text-orange mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto mb-5 text-[0.84rem] text-muted bg-page px-3.5 py-2.5 rounded-lg border border-subtle">
                      Contact us for current fees and batch details.
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate(
                            '/demo-class',
                            `course=${encodeURIComponent(course.demoCourseParam)}`
                          )
                        }
                        className="bg-orange hover:bg-orange-hover text-white font-semibold text-[0.9rem] py-3 px-5 rounded-lg transition-colors whitespace-nowrap"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        Free Demo Class
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('/contact')}
                        className="border border-subtle hover:border-navy hover:bg-light-blue text-navy font-semibold text-[0.9rem] py-3 px-5 rounded-lg transition-colors whitespace-nowrap"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        Enquire Now
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
