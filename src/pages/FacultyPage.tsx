import { FACULTY, type RoutePath } from '../data/siteData';
import { CtaBanner, PageBanner, Reveal } from '../components/Common';

export function FacultyPage({
  onNavigate,
}: {
  onNavigate: (path: RoutePath) => void;
}) {
  return (
    <div>
      <PageBanner
        currentPage="Faculty"
        title="Meet Our Expert Faculty"
        subtitle="Every subject at Cube Tutorials is led by a dedicated, experienced specialist committed to personal student mentorship."
        onNavigate={onNavigate}
      />

      <section className="bg-page py-16 md:py-20">
        <div className="max-w-[1220px] mx-auto px-5 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {FACULTY.map((member) => (
              <Reveal
                key={member.name}
                className="bg-white rounded-[18px] border border-subtle shadow-[var(--shadow-card)] p-7 md:p-8 flex flex-col sm:flex-row gap-6 items-start transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)]"
              >
                <div
                  className="w-[84px] h-[84px] rounded-full bg-gradient-to-br from-navy to-navy-secondary text-white flex items-center justify-center text-2xl font-extrabold border-4 border-light-blue shadow-[var(--shadow-card)] shrink-0"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {member.initials}
                </div>
                <div>
                  <span className="inline-block text-[0.75rem] font-bold uppercase tracking-[0.06em] text-orange mb-1.5">
                    {member.subject}
                  </span>
                  <h2 className="text-[1.35rem] font-bold text-navy mb-1">
                    {member.name}
                  </h2>
                  <div className="text-[0.9rem] font-semibold text-navy-secondary mb-3">
                    {member.role} · {member.experience}
                  </div>
                  <p className="text-muted text-[0.94rem] leading-relaxed mb-3.5">
                    {member.bio}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-[0.82rem] font-semibold text-navy/85">
                    {member.credentials.map((cred, idx) => (
                      <span key={cred} className="inline-flex items-center gap-2">
                        {idx > 0 && (
                          <span aria-hidden="true" className="text-muted/50">
                            ·
                          </span>
                        )}
                        {cred}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="text-center text-muted text-[0.86rem] italic mt-7">
            Note: Neutral monogram avatars are displayed above. Official faculty
            portraits can be added upon management confirmation.
          </p>

          <Reveal className="mt-12">
            <CtaBanner
              title="Experience Our Faculty in a Live Offline Class"
              description="Attend a free demo lecture in Physics, Chemistry, Mathematics, or Biology at our South Bopal centre."
              primaryLabel="Book Free Demo Class"
              onPrimary={() => onNavigate('/demo-class')}
            />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
