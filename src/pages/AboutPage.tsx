import {
  Calendar,
  Eye,
  LineChart,
  MapPin,
  Presentation,
  Target,
  Users,
} from 'lucide-react';
import { IMAGES, SITE_INFO, type RoutePath } from '../data/siteData';
import {
  CtaBanner,
  Eyebrow,
  PageBanner,
  Reveal,
  SmartImage,
} from '../components/Common';

export function AboutPage({
  onNavigate,
}: {
  onNavigate: (path: RoutePath) => void;
}) {
  return (
    <div>
      <PageBanner
        currentPage="About Us"
        title="About Cube Tutorials"
        subtitle="Dedicated to disciplined, 100% offline classroom education in South Bopal, Ahmedabad since 2009."
        onNavigate={onNavigate}
      />

      {/* Institute Introduction & History */}
      <section className="bg-white py-20">
        <div className="max-w-[1220px] mx-auto px-5 md:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <Eyebrow>Our Story Since 2009</Eyebrow>
            <h2 className="text-navy text-[clamp(1.85rem,3vw,2.5rem)] font-bold leading-[1.2] mb-4">
              Building Strong Academic Foundations in South Bopal &amp; Shela
            </h2>
            <p className="text-muted text-[1.03rem] leading-relaxed mb-4">
              Established in 2009, Cube Tutorials has grown into a trusted
              academic home for students in South Bopal, Bopal, and Shela
              preparing for Class IX–XII Science, JEE, NEET, and GUJCET.
            </p>
            <p className="text-muted text-[0.97rem] leading-relaxed mb-4">
              Unlike overcrowded coaching factories or impersonal recorded video
              platforms, Cube Tutorials was built around a simple conviction:
              true learning happens face-to-face, in a disciplined classroom
              where teachers know every student&apos;s strengths and learning
              gaps.
            </p>
            <p className="text-muted text-[0.97rem] leading-relaxed">
              Every batch is capped at a maximum of 25–27 students, ensuring
              genuine interaction, immediate doubt resolution, and consistent
              parent-teacher communication.
            </p>
          </Reveal>
          <Reveal className="rounded-[24px] overflow-hidden shadow-[var(--shadow-elevated)]">
            <SmartImage
              src={IMAGES.campusInterior}
              alt="Cube Tutorials classroom environment in South Bopal"
              className="w-full aspect-[4/3] object-cover"
            />
          </Reveal>
        </div>
      </section>

      {/* Founder Introduction */}
      <section className="bg-page py-20">
        <div className="max-w-[1220px] mx-auto px-5 md:px-6">
          <Reveal className="bg-white rounded-[18px] border border-subtle shadow-[var(--shadow-card)] p-8 md:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-9 items-center">
              <div className="flex flex-col items-center text-center bg-light-blue p-9 rounded-[18px]">
                <div
                  className="w-[104px] h-[104px] rounded-full bg-gradient-to-br from-navy to-navy-secondary text-white flex items-center justify-center text-[2rem] font-extrabold mb-4 border-4 border-white shadow-[var(--shadow-card)]"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  AS
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.08em] text-orange mb-1.5">
                  Founder
                </span>
                <h3 className="text-[1.4rem] font-bold text-navy mb-1">
                  {SITE_INFO.founder}
                </h3>
                <p className="text-muted text-[0.9rem]">
                  Founded Cube Tutorials in 2009
                </p>
              </div>
              <div>
                <Eyebrow>Leadership</Eyebrow>
                <h2 className="text-navy text-[1.85rem] font-bold leading-tight mb-4">
                  A Message From Our Founder
                </h2>
                <p className="text-muted text-[0.97rem] leading-relaxed mb-4">
                  When Mr. Amit Shah founded Cube Tutorials in 2009, the goal was
                  clear: to create an institute in South Bopal where students
                  receive honest academic guidance, structured daily practice,
                  and personal mentoring without getting lost in a crowd.
                </p>
                <p className="text-muted text-[0.97rem] leading-relaxed mb-6">
                  Under his stewardship, Cube Tutorials has remained steadfastly
                  committed to 100% offline, live classroom teaching—maintaining
                  strict batch limits and partnering with experienced Heads of
                  Department across Physics, Chemistry, Mathematics, and
                  Biology.
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.86rem] font-semibold text-navy">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-orange" aria-hidden="true" />
                    Established 2009
                  </span>
                  <span aria-hidden="true" className="text-muted/50">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-orange" aria-hidden="true" />
                    South Bopal, Ahmedabad
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-white py-20">
        <div className="max-w-[1220px] mx-auto px-5 md:px-6 grid grid-cols-1 md:grid-cols-2 gap-7">
          <Reveal className="bg-navy text-white rounded-[18px] p-8">
            <div className="w-13 h-13 rounded-xl bg-orange/20 text-orange flex items-center justify-center mb-5">
              <Eye className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="text-white text-[1.4rem] font-bold mb-3">
              Our Vision
            </h3>
            <p className="text-white/82 text-[1rem] leading-relaxed">
              To provide disciplined in-person coaching and become a trusted
              institute for JEE and NEET preparation, grounded in close personal
              attention to every learner.
            </p>
          </Reveal>

          <Reveal className="bg-light-blue border border-slate-300/80 rounded-[18px] p-8">
            <div className="w-13 h-13 rounded-xl bg-navy text-white flex items-center justify-center mb-5">
              <Target className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="text-navy text-[1.4rem] font-bold mb-3">
              Our Mission
            </h3>
            <p className="text-muted text-[1rem] leading-relaxed">
              To provide quality education, mentorship, and personal attention
              that build students&apos; confidence, conceptual clarity, and
              genuine academic excellence.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Teaching Philosophy */}
      <section className="bg-page py-20">
        <div className="max-w-[1220px] mx-auto px-5 md:px-6">
          <Reveal className="max-w-[680px] mx-auto text-center mb-12">
            <Eyebrow>Teaching Philosophy</Eyebrow>
            <h2 className="text-navy text-[clamp(1.85rem,3vw,2.5rem)] font-bold">
              How We Nurture Every Student
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            <Reveal className="group bg-white rounded-[18px] border border-subtle shadow-[var(--shadow-card)] p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)]">
              <div className="w-[52px] h-[52px] rounded-xl bg-light-blue text-navy group-hover:bg-orange group-hover:text-white flex items-center justify-center mb-4 transition-colors">
                <Presentation className="w-5.5 h-5.5" aria-hidden="true" />
              </div>
              <h3 className="text-[1.12rem] font-bold text-navy mb-2">
                Offline Learning Advantage
              </h3>
              <p className="text-muted text-[0.94rem] leading-relaxed">
                Face-to-face classes create immediate engagement, real-time
                doubt clearing, and healthy peer discipline that recorded
                lectures cannot match.
              </p>
            </Reveal>

            <Reveal className="group bg-white rounded-[18px] border border-subtle shadow-[var(--shadow-card)] p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)]">
              <div className="w-[52px] h-[52px] rounded-xl bg-light-blue text-navy group-hover:bg-orange group-hover:text-white flex items-center justify-center mb-4 transition-colors">
                <Users className="w-5.5 h-5.5" aria-hidden="true" />
              </div>
              <h3 className="text-[1.12rem] font-bold text-navy mb-2">
                Small-Batch Teaching
              </h3>
              <p className="text-muted text-[0.94rem] leading-relaxed">
                With a maximum of 25–27 students per batch, no student sits in
                the back row unnoticed. Every learner is actively involved.
              </p>
            </Reveal>

            <Reveal className="group bg-white rounded-[18px] border border-subtle shadow-[var(--shadow-card)] p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)]">
              <div className="w-[52px] h-[52px] rounded-xl bg-light-blue text-navy group-hover:bg-orange group-hover:text-white flex items-center justify-center mb-4 transition-colors">
                <LineChart className="w-5.5 h-5.5" aria-hidden="true" />
              </div>
              <h3 className="text-[1.12rem] font-bold text-navy mb-2">
                Weekly Tests &amp; Progress Analysis
              </h3>
              <p className="text-muted text-[0.94rem] leading-relaxed">
                Weekly tests with same-day analysis track each student&apos;s
                accuracy, speed, and topic-wise strengths for targeted
                mentoring.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-14">
        <div className="max-w-[1220px] mx-auto px-5 md:px-6">
          <Reveal>
            <CtaBanner
              title="Meet Our Faculty & Visit the Campus"
              description="Book a free demo class in South Bopal and experience our small-batch offline teaching firsthand."
              primaryLabel="Book Free Demo Class"
              onPrimary={() => onNavigate('/demo-class')}
              secondaryLabel="Meet Faculty"
              onSecondary={() => onNavigate('/faculty')}
            />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
