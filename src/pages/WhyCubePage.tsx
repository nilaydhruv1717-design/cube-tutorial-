import {
  BookOpen,
  CalendarDays,
  Compass,
  FileCheck2,
  HeartHandshake,
  Languages,
  Presentation,
  School,
  Users,
  Zap,
} from 'lucide-react';
import { WHY_CUBE_PRACTICES, type RoutePath } from '../data/siteData';
import { CtaBanner, PageBanner, Reveal } from '../components/Common';

const PRACTICE_ICONS = {
  school: School,
  presentation: Presentation,
  users: Users,
  heart: HeartHandshake,
  calendar: CalendarDays,
  'file-check': FileCheck2,
  zap: Zap,
  'book-open': BookOpen,
  compass: Compass,
  languages: Languages,
} as const;

export function WhyCubePage({
  onNavigate,
}: {
  onNavigate: (path: RoutePath) => void;
}) {
  return (
    <div>
      <PageBanner
        currentPage="Why Choose Cube"
        title="Why Choose Cube Tutorials"
        subtitle="Ten core academic practices that make our South Bopal classroom environment genuinely effective for JEE, NEET, GUJCET, and Board students."
        onNavigate={onNavigate}
      />

      <section className="bg-page py-16 md:py-20">
        <div className="max-w-[1220px] mx-auto px-5 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {WHY_CUBE_PRACTICES.map((practice) => {
              const Icon = PRACTICE_ICONS[practice.icon];
              return (
                <Reveal
                  key={practice.title}
                  className="group bg-white rounded-[18px] border border-subtle shadow-[var(--shadow-card)] p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)]"
                >
                  <div className="w-[52px] h-[52px] rounded-xl bg-light-blue text-navy group-hover:bg-orange group-hover:text-white flex items-center justify-center mb-4 transition-colors">
                    <Icon className="w-5.5 h-5.5" aria-hidden="true" />
                  </div>
                  <h2 className="text-[1.12rem] font-bold text-navy mb-2">
                    {practice.title}
                  </h2>
                  <p className="text-muted text-[0.94rem] leading-relaxed">
                    {practice.description}
                  </p>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-14">
            <CtaBanner
              title="See the Difference in a Free Demo Class"
              description="Join an upcoming offline session in South Bopal and evaluate our teaching style firsthand."
              primaryLabel="Book Free Demo Class"
              onPrimary={() => onNavigate('/demo-class')}
            />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
