import { useState } from 'react';
import {
  ArrowRight,
  Award,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  Clock,
  FilePenLine,
  GraduationCap,
  Landmark,
  Languages,
  ListChecks,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Presentation,
  School,
  ShieldCheck,
  Star,
  Users,
} from 'lucide-react';
import {
  COURSES,
  FACULTY,
  FAQS,
  HOME_FEATURES,
  IMAGES,
  METHODOLOGY_STEPS,
  SITE_INFO,
  TESTIMONIALS,
  type RoutePath,
} from '../data/siteData';
import {
  CtaBanner,
  Eyebrow,
  Reveal,
  SmartImage,
  StatCounter,
} from '../components/Common';
import { GoogleIcon } from '../components/Icons';

const FEATURE_ICONS = {
  chalkboard: Presentation,
  users: Users,
  'file-pen': FilePenLine,
  'list-check': ListChecks,
  'graduation-cap': GraduationCap,
  languages: Languages,
} as const;

export function HomePage({
  onNavigate,
}: {
  onNavigate: (path: RoutePath, query?: string) => void;
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy via-navy-secondary to-[#1E355C] text-white pt-16 pb-24 md:pt-20 md:pb-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 118, 40, 0.16) 0%, transparent 70%)',
          }}
        />
        <div className="relative z-10 max-w-[1220px] mx-auto px-5 md:px-6 grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/18 px-3.5 py-1.5 rounded-full text-[0.83rem] font-semibold text-[#FFD1B5] mb-5">
              <ShieldCheck className="w-4 h-4 text-orange shrink-0" aria-hidden="true" />
              <span>South Bopal, Ahmedabad · Trusted Since 2009</span>
            </div>
            <h1 className="text-white text-[clamp(2.25rem,4.3vw,3.45rem)] font-extrabold leading-[1.12] mb-5">
              Build Your Future.{' '}
              <span className="text-orange">Master Your Goals.</span>
            </h1>
            <p className="text-[1.06rem] md:text-[1.1rem] text-white/84 leading-relaxed mb-8 max-w-[560px]">
              100% offline, face-to-face classroom coaching for Class IX–XII
              Science, JEE, NEET, and GUJCET. Small batches of maximum 25–27
              students ensure personal attention, disciplined mentoring, and
              genuine conceptual clarity.
            </p>
            <div className="flex flex-wrap gap-3.5 mb-9">
              <button
                type="button"
                onClick={() => onNavigate('/demo-class')}
                className="inline-flex items-center justify-center gap-2.5 bg-orange hover:bg-orange-hover text-white font-semibold px-7 py-3.5 rounded-lg transition-all shadow-[var(--shadow-orange)] hover:-translate-y-0.5 whitespace-nowrap"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                <CalendarCheck className="w-4.5 h-4.5" aria-hidden="true" />
                Book a Free Demo Class
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/courses')}
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/28 hover:border-white font-semibold px-7 py-3.5 rounded-lg transition-all whitespace-nowrap"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Explore Our Courses
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2.5 pt-6 border-t border-white/15 text-[0.88rem] text-white/88 font-medium">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-orange shrink-0" aria-hidden="true" />
                100% Offline Classroom
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-orange shrink-0" aria-hidden="true" />
                Max 25–27 Students / Batch
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-orange shrink-0" aria-hidden="true" />
                English &amp; Hindi Teaching
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[24px] overflow-hidden shadow-[var(--shadow-hero)] border border-white/16 bg-navy-secondary">
              <SmartImage
                src={IMAGES.heroClassroom}
                alt="Cube Tutorials offline classroom teaching session in South Bopal, Ahmedabad"
                loading="eager"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-5 bg-white text-navy p-4 rounded-xl shadow-[var(--shadow-hero)] flex items-center gap-3.5 sm:max-w-[300px]">
              <div className="w-11 h-11 rounded-[10px] bg-orange/12 text-orange flex items-center justify-center shrink-0">
                <Presentation className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <strong
                  className="block text-[0.94rem] leading-snug"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Zero Recorded Shortcuts
                </strong>
                <span className="text-[0.8rem] text-muted leading-snug block">
                  Live in-person doubt solving &amp; weekly NTA-pattern testing
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Institute Statistics Strip */}
      <section className="relative z-20 -mt-10 pb-6">
        <div className="max-w-[1220px] mx-auto px-5 md:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <Reveal className="bg-white rounded-[18px] p-6 shadow-[var(--shadow-elevated)] border border-subtle flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-light-blue text-navy flex items-center justify-center shrink-0">
              <Landmark className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <StatCounter target={2009} start={1995} />
              <div className="text-[0.85rem] text-muted mt-0.5">
                Established in South Bopal
              </div>
            </div>
          </Reveal>
          <Reveal className="bg-white rounded-[18px] p-6 shadow-[var(--shadow-elevated)] border border-subtle flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-light-blue text-navy flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <div
                className="font-extrabold text-[1.55rem] leading-tight text-navy tabular-nums"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                25–27
              </div>
              <div className="text-[0.85rem] text-muted mt-0.5">
                Max Students Per Batch
              </div>
            </div>
          </Reveal>
          <Reveal className="bg-white rounded-[18px] p-6 shadow-[var(--shadow-elevated)] border border-subtle flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-light-blue text-navy flex items-center justify-center shrink-0">
              <School className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <StatCounter target={100} suffix="%" />
              <div className="text-[0.85rem] text-muted mt-0.5">
                Offline Face-to-Face Teaching
              </div>
            </div>
          </Reveal>
          <Reveal className="bg-white rounded-[18px] p-6 shadow-[var(--shadow-elevated)] border border-subtle flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-light-blue text-navy flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <StatCounter target={22} suffix="+ Yrs" />
              <div className="text-[0.85rem] text-muted mt-0.5">
                Senior Faculty Experience
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* About Cube Tutorials Introduction */}
      <section className="bg-white py-20 md:py-24">
        <div className="max-w-[1220px] mx-auto px-5 md:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14 items-center">
          <Reveal className="rounded-[24px] overflow-hidden shadow-[var(--shadow-elevated)]">
            <SmartImage
              src={IMAGES.aboutMentoring}
              alt="Personal mentoring and small-batch attention at Cube Tutorials"
              className="w-full aspect-[4/3] object-cover"
            />
          </Reveal>
          <Reveal>
            <Eyebrow>About Cube Tutorials</Eyebrow>
            <h2 className="text-navy text-[clamp(1.85rem,3.1vw,2.55rem)] font-bold leading-[1.2] mb-4">
              Disciplined In-Person Coaching Built on Personal Accountability
            </h2>
            <p className="text-muted text-[1.03rem] leading-relaxed mb-6">
              Founded in 2009 by <strong className="text-navy">Mr. Amit Shah</strong>,
              Cube Tutorials serves students across South Bopal, Bopal, and Shela
              with a singular commitment: every student deserves live,
              face-to-face instruction from subject specialists who know them by
              name.
            </p>
            <ul className="space-y-3 mb-7 text-[0.96rem]">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-orange mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  <strong className="text-navy">Vision:</strong> To provide
                  disciplined in-person coaching and become a trusted institute
                  for JEE and NEET preparation.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-orange mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  <strong className="text-navy">Mission:</strong> To provide
                  quality education, mentorship, and personal attention that
                  build students&apos; confidence and academic excellence.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-orange mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  <strong className="text-navy">Bilingual Clarity:</strong>{' '}
                  Concepts explained clearly in a balanced English and Hindi mix
                  so no student feels left behind.
                </span>
              </li>
            </ul>
            <button
              type="button"
              onClick={() => onNavigate('/about')}
              className="inline-flex items-center gap-2 bg-navy hover:bg-navy-secondary text-white font-semibold px-6 py-3 rounded-lg transition-all hover:-translate-y-0.5"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Read Our Story
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </Reveal>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="bg-page py-20 md:py-24">
        <div className="max-w-[1220px] mx-auto px-5 md:px-6">
          <Reveal className="max-w-[680px] mx-auto text-center mb-12">
            <Eyebrow>Academic Programmes</Eyebrow>
            <h2 className="text-navy text-[clamp(1.85rem,3.1vw,2.6rem)] font-bold leading-[1.2] mb-3.5">
              Focused Courses for School &amp; Competitive Excellence
            </h2>
            <p className="text-muted text-[1.04rem]">
              Structured offline batches tailored for Gujarat Board, CBSE, JEE,
              NEET, and GUJCET aspirants.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {COURSES.map((course) => (
              <Reveal key={course.id}>
                <article className="group bg-white rounded-[18px] border border-subtle shadow-[var(--shadow-card)] overflow-hidden flex flex-col h-full transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)]">
                  <div className="relative aspect-[16/9] overflow-hidden bg-navy-secondary">
                    <SmartImage
                      src={course.image}
                      alt={course.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3.5 left-3.5 bg-navy text-white text-[0.74rem] font-bold px-3 py-1 rounded-full">
                      {course.tag}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-[1.22rem] font-bold text-navy mb-2.5">
                      {course.title}
                    </h3>
                    <p className="text-muted text-[0.94rem] leading-relaxed mb-4">
                      {course.summary}
                    </p>
                    <div className="flex items-center gap-2 text-[0.8rem] font-semibold text-navy/80 mb-4 flex-wrap">
                      {course.homePills.map((item, idx) => (
                        <span key={item} className="inline-flex items-center gap-2">
                          {idx > 0 && (
                            <span aria-hidden="true" className="text-muted/60">
                              ·
                            </span>
                          )}
                          {item}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto mb-4 text-[0.84rem] text-muted bg-page px-3.5 py-2.5 rounded-lg border border-subtle">
                      Contact us for current fees and batch details.
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate(
                            '/demo-class',
                            `course=${encodeURIComponent(course.demoCourseParam)}`
                          )
                        }
                        className="bg-orange hover:bg-orange-hover text-white font-semibold text-[0.86rem] py-2.5 px-4 rounded-lg transition-colors whitespace-nowrap"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        Free Demo
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate('/courses', `category=${course.category}`)
                        }
                        className="border border-subtle hover:border-navy hover:bg-light-blue text-navy font-semibold text-[0.86rem] py-2.5 px-4 rounded-lg transition-colors whitespace-nowrap"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="text-center mt-10">
            <button
              type="button"
              onClick={() => onNavigate('/courses')}
              className="inline-flex items-center gap-2 bg-navy hover:bg-navy-secondary text-white font-semibold px-6 py-3.5 rounded-lg transition-all hover:-translate-y-0.5"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              View All Courses &amp; Syllabus Details
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose Cube Tutorials */}
      <section className="bg-white py-20 md:py-24">
        <div className="max-w-[1220px] mx-auto px-5 md:px-6">
          <Reveal className="max-w-[680px] mx-auto text-center mb-12">
            <Eyebrow>The Cube Advantage</Eyebrow>
            <h2 className="text-navy text-[clamp(1.85rem,3.1vw,2.6rem)] font-bold leading-[1.2] mb-3.5">
              Why Parents &amp; Students Trust Cube Tutorials
            </h2>
            <p className="text-muted text-[1.04rem]">
              Every element of our classroom system is designed to turn daily
              effort into measurable academic progress.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {HOME_FEATURES.map((feat) => {
              const Icon = FEATURE_ICONS[feat.icon];
              return (
                <Reveal
                  key={feat.title}
                  className="group bg-white rounded-[18px] border border-subtle shadow-[var(--shadow-card)] p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)]"
                >
                  <div className="w-[52px] h-[52px] rounded-xl bg-light-blue text-navy group-hover:bg-orange group-hover:text-white flex items-center justify-center mb-4 transition-colors">
                    <Icon className="w-5.5 h-5.5" aria-hidden="true" />
                  </div>
                  <h3 className="text-[1.12rem] font-bold text-navy mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-muted text-[0.94rem] leading-relaxed">
                    {feat.description}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Meet Our Expert Faculty */}
      <section className="bg-light-blue py-20 md:py-24">
        <div className="max-w-[1220px] mx-auto px-5 md:px-6">
          <Reveal className="max-w-[680px] mx-auto text-center mb-12">
            <Eyebrow>Expert Faculty</Eyebrow>
            <h2 className="text-navy text-[clamp(1.85rem,3.1vw,2.6rem)] font-bold leading-[1.2] mb-3.5">
              Great Results Start With Great Teachers
            </h2>
            <p className="text-muted text-[1.04rem]">
              Learn directly from seasoned subject heads who mentor students
              personally throughout their academic journey.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FACULTY.map((member) => (
              <Reveal
                key={member.name}
                className="bg-white rounded-[18px] border border-subtle shadow-[var(--shadow-card)] p-7 text-center flex flex-col items-center transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)]"
              >
                <div
                  className="w-[84px] h-[84px] rounded-full bg-gradient-to-br from-navy to-navy-secondary text-white flex items-center justify-center text-2xl font-extrabold mb-4 border-4 border-light-blue shadow-[var(--shadow-card)]"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {member.initials}
                </div>
                <span className="text-[0.74rem] font-bold uppercase tracking-[0.06em] text-orange mb-1.5">
                  {member.subject}
                </span>
                <h3 className="text-[1.16rem] font-bold text-navy mb-1">
                  {member.name}
                </h3>
                <div className="text-[0.87rem] font-semibold text-navy-secondary mb-2.5">
                  {member.role}
                </div>
                <p className="text-[0.85rem] text-muted leading-relaxed">
                  {member.shortMeta}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="text-center mt-9">
            <button
              type="button"
              onClick={() => onNavigate('/faculty')}
              className="inline-flex items-center gap-2 bg-navy hover:bg-navy-secondary text-white font-semibold px-6 py-3.5 rounded-lg transition-all hover:-translate-y-0.5"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Meet Our Full Faculty Team
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Teaching Methodology */}
      <section className="bg-gradient-to-br from-navy to-navy-secondary text-white py-20 md:py-24">
        <div className="max-w-[1220px] mx-auto px-5 md:px-6">
          <Reveal className="max-w-[680px] mx-auto text-center mb-12">
            <Eyebrow dark>Teaching Methodology</Eyebrow>
            <h2 className="text-white text-[clamp(1.85rem,3.1vw,2.6rem)] font-bold leading-[1.2] mb-3.5">
              A Proven 4-Step Academic Cycle
            </h2>
            <p className="text-white/78 text-[1.04rem]">
              Consistent daily structure designed to eliminate last-minute exam
              anxiety.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {METHODOLOGY_STEPS.map((item) => (
              <Reveal
                key={item.step}
                className="bg-white/6 border border-white/12 rounded-[18px] p-6.5"
              >
                <span className="inline-block text-xs font-bold uppercase tracking-[0.08em] text-[#FF9457] mb-3">
                  {item.step}
                </span>
                <h3 className="text-white text-[1.15rem] font-bold mb-2">
                  {item.title}
                </h3>
                <p className="text-white/78 text-[0.92rem] leading-relaxed">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Student Reviews */}
      <section className="bg-white py-20 md:py-24">
        <div className="max-w-[1220px] mx-auto px-5 md:px-6">
          <Reveal className="max-w-[680px] mx-auto text-center mb-12">
            <Eyebrow>Student Reviews</Eyebrow>
            <h2 className="text-navy text-[clamp(1.85rem,3.1vw,2.6rem)] font-bold leading-[1.2] mb-3.5">
              What Our Students Say
            </h2>
            <p className="text-muted text-[1.04rem]">
              Verified student feedback shared publicly on Google Reviews.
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
                    <div className="text-[0.8rem] text-muted">Google Review</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/results')}
              className="inline-flex items-center gap-2 border border-subtle hover:border-navy hover:bg-light-blue text-navy font-semibold px-6 py-3 rounded-lg transition-colors"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              View Achievements &amp; Reviews
            </button>
            <a
              href={SITE_INFO.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-navy hover:bg-navy-secondary text-white font-semibold px-6 py-3 rounded-lg transition-colors"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              <GoogleIcon className="w-4 h-4" />
              Read Reviews on Google
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-page py-20 md:py-24">
        <div className="max-w-[1220px] mx-auto px-5 md:px-6">
          <Reveal className="max-w-[680px] mx-auto text-center mb-12">
            <Eyebrow>Frequently Asked Questions</Eyebrow>
            <h2 className="text-navy text-[clamp(1.85rem,3.1vw,2.6rem)] font-bold leading-[1.2]">
              Common Questions From Parents &amp; Students
            </h2>
          </Reveal>

          <div className="max-w-[820px] mx-auto space-y-3.5">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className={`bg-white rounded-xl border transition-shadow ${
                    isOpen
                      ? 'border-slate-300 shadow-[var(--shadow-card)]'
                      : 'border-subtle'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left text-navy font-bold text-[1.01rem]"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    <span>{faq.question}</span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                        isOpen
                          ? 'bg-orange text-white rotate-180'
                          : 'bg-light-blue text-navy'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-muted text-[0.95rem] leading-relaxed">
                      {faq.hasDemoLink ? (
                        <>
                          You can request a free demo class online via our{' '}
                          <button
                            type="button"
                            onClick={() => onNavigate('/demo-class')}
                            className="text-orange font-semibold hover:underline"
                          >
                            Demo Class page
                          </button>
                          , call us at{' '}
                          <a
                            href={SITE_INFO.phoneHref}
                            className="text-navy font-semibold hover:underline tabular-nums"
                          >
                            {SITE_INFO.phoneDisplay}
                          </a>
                          , or visit our South Bopal campus during opening hours
                          for current batch timings and fee details.
                        </>
                      ) : (
                        faq.answer
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact & Location Section */}
      <section className="bg-white py-20 md:py-24">
        <div className="max-w-[1220px] mx-auto px-5 md:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <Eyebrow>Visit Our Campus</Eyebrow>
            <h2 className="text-navy text-[clamp(1.85rem,3.1vw,2.55rem)] font-bold leading-[1.2] mb-3">
              Conveniently Located in South Bopal, Ahmedabad
            </h2>
            <p className="text-muted text-[1.03rem] mb-6">
              Easy access for students from South Bopal, Bopal, and Shela.
            </p>
            <ul className="space-y-3 mb-7 text-[0.95rem]">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-orange mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  <strong className="text-navy">Address:</strong>{' '}
                  {SITE_INFO.fullAddress}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-orange mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  <strong className="text-navy">Phone / WhatsApp:</strong>{' '}
                  <a
                    href={SITE_INFO.phoneHref}
                    className="text-navy font-semibold hover:underline tabular-nums"
                  >
                    {SITE_INFO.phoneDisplay}
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-orange mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  <strong className="text-navy">Email:</strong>{' '}
                  <a
                    href={SITE_INFO.emailHref}
                    className="text-navy font-semibold hover:underline"
                  >
                    {SITE_INFO.email}
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-orange mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  <strong className="text-navy">Opening Hours:</strong>{' '}
                  {SITE_INFO.hoursShort}
                </span>
              </li>
            </ul>
            <div className="flex flex-wrap gap-3">
              <a
                href={SITE_INFO.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-navy hover:bg-navy-secondary text-white font-semibold px-6 py-3 rounded-lg transition-colors"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                Get Directions
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 border border-subtle hover:border-navy hover:bg-light-blue text-navy font-semibold px-6 py-3 rounded-lg transition-colors"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Contact Page
              </button>
            </div>
          </Reveal>

          <Reveal>
            <iframe
              title="Cube Tutorials South Bopal Location Map"
              src={SITE_INFO.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-[360px] border-0 rounded-[18px] shadow-[var(--shadow-card)] bg-light-blue"
            />
          </Reveal>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="bg-page py-14">
        <div className="max-w-[1220px] mx-auto px-5 md:px-6">
          <Reveal>
            <CtaBanner
              title="Experience Our Classroom Before You Decide"
              description="Attend a free offline demo session in South Bopal and meet our subject specialists in person."
              primaryLabel="Book Free Demo Class"
              onPrimary={() => onNavigate('/demo-class')}
              secondaryLabel={SITE_INFO.phoneDisplay}
              secondaryHref={SITE_INFO.phoneHref}
              secondaryIcon={<Phone className="w-4 h-4" aria-hidden="true" />}
            />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
