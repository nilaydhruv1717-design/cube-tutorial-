import { Atom, BookOpen, GraduationCap, Star, Stethoscope } from 'lucide-react';
import { SITE_INFO, TESTIMONIALS, type RoutePath } from '../data/siteData';
import { Eyebrow, PageBanner, Reveal } from '../components/Common';
import { GoogleIcon } from '../components/Icons';

const EXAM_TRACKS = [
  {
    icon: Atom,
    title: 'JEE Main & Advanced',
    description:
      'Engineering entrance preparation with daily practice problems and NTA-pattern mock testing.',
  },
  {
    icon: Stethoscope,
    title: 'NEET (UG)',
    description:
      'NCERT-anchored medical entrance coaching with PYQ analysis and same-day test review.',
  },
  {
    icon: GraduationCap,
    title: 'GUJCET',
    description:
      'State-level entrance coaching aligned seamlessly with Gujarat Board Class XII Science.',
  },
  {
    icon: BookOpen,
    title: 'Class IX–XII Boards',
    description:
      'Strong conceptual preparation for Gujarat Board (GSEB) and CBSE school & board exams.',
  },
];

export function ResultsPage({
  onNavigate,
}: {
  onNavigate: (path: RoutePath) => void;
}) {
  return (
    <div>
      <PageBanner
        currentPage="Results & Achievements"
        title="Results & Student Reviews"
        subtitle="Verified student experiences and our structured preparation tracks across Board and Competitive examinations."
        onNavigate={onNavigate}
      />

      {/* Exam Categories */}
      <section className="bg-white py-20">
        <div className="max-w-[1220px] mx-auto px-5 md:px-6">
          <Reveal className="max-w-[680px] mx-auto text-center mb-12">
            <Eyebrow>Exam Categories</Eyebrow>
            <h2 className="text-navy text-[clamp(1.85rem,3vw,2.5rem)] font-bold mb-3">
              Preparation Tracks We Focus On
            </h2>
            <p className="text-muted text-[1.03rem]">
              Official year-wise topper lists and verified scorecards can be
              added to this section once provided by Cube Tutorials management.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {EXAM_TRACKS.map((track) => {
              const Icon = track.icon;
              return (
                <Reveal
                  key={track.title}
                  className="group bg-white rounded-[18px] border border-subtle shadow-[var(--shadow-card)] p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)]"
                >
                  <div className="w-[52px] h-[52px] rounded-xl bg-light-blue text-navy group-hover:bg-orange group-hover:text-white flex items-center justify-center mb-4 transition-colors">
                    <Icon className="w-5.5 h-5.5" aria-hidden="true" />
                  </div>
                  <h3 className="text-[1.12rem] font-bold text-navy mb-2">
                    {track.title}
                  </h3>
                  <p className="text-muted text-[0.93rem] leading-relaxed">
                    {track.description}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Verified Student Testimonials */}
      <section className="bg-page py-20">
        <div className="max-w-[1220px] mx-auto px-5 md:px-6">
          <Reveal className="max-w-[680px] mx-auto text-center mb-12">
            <Eyebrow>Google Reviews</Eyebrow>
            <h2 className="text-navy text-[clamp(1.85rem,3vw,2.5rem)] font-bold mb-3">
              Students Who Made Us Proud
            </h2>
            <p className="text-muted text-[1.03rem]">
              Authentic reviews published publicly by students on Google.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {TESTIMONIALS.map((review) => (
              <Reveal
                key={review.name}
                className="bg-white rounded-[18px] border border-subtle shadow-[var(--shadow-card)] p-7 flex flex-col justify-between h-full"
              >
                <div>
                  <div
                    className="flex gap-1 text-amber-500 mb-3.5"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-amber-500 text-amber-500"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="text-ink text-[0.97rem] leading-relaxed mb-6">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-subtle">
                  <div
                    className="w-10.5 h-10.5 rounded-full bg-light-blue text-navy font-bold flex items-center justify-center shrink-0 text-sm"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {review.initials}
                  </div>
                  <div>
                    <div
                      className="font-bold text-[0.94rem] text-navy"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {review.name}
                    </div>
                    <div className="text-[0.8rem] text-muted">
                      {review.source}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="text-center mt-9">
            <a
              href={SITE_INFO.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-navy hover:bg-navy-secondary text-white font-semibold px-6 py-3.5 rounded-lg transition-colors"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              <GoogleIcon className="w-4 h-4" />
              Read All Reviews on Google
            </a>
          </div>

          <Reveal className="mt-10 bg-light-blue border border-slate-300/80 rounded-[18px] p-6">
            <p className="text-[0.92rem] text-ink leading-relaxed">
              <strong className="text-navy">Academic Integrity &amp; Disclaimer:</strong>{' '}
              Cube Tutorials does not publish fabricated student ranks, marks, or
              unverified photographs. Official historical result records and
              student scorecards can be inspected in person at our South Bopal
              campus or added here upon management verification. Individual exam
              outcomes depend on consistent student effort and attendance.
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
