import { GraduationCap, MapPin, Quote, Target, UserRound, Cpu, CalendarDays } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';

const facts = [
  {
    icon: GraduationCap,
    label: 'College',
    value: profile.college,
    wide: true,
  },
  {
    icon: Cpu,
    label: 'Department',
    value: profile.department,
  },
  {
    icon: CalendarDays,
    label: 'Year',
    value: profile.year,
  },
  {
    icon: MapPin,
    label: 'Location',
    value: profile.location,
    wide: true,
  },
];

const driving = ['Programming', 'Problem-solving', 'Emerging technology', 'Practical projects'];

export function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Story */}
          <div>
            <SectionHeading
              index="01"
              eyebrow="About Me"
              title={
                <>
                  Turning curiosity into{' '}
                  <span className="text-gradient">practical solutions.</span>
                </>
              }
            />

            <div className="mt-8 space-y-5">
              {profile.about.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 32)} delay={0.06 * index}>
                  <p
                    className={
                      index === 0
                        ? 'font-display text-xl font-medium leading-relaxed tracking-[-0.01em] text-text sm:text-[1.4rem] sm:leading-[1.55]'
                        : 'text-[15px] leading-relaxed text-muted sm:text-base sm:leading-[1.8]'
                    }
                  >
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2} className="mt-9">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted">What drives me</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {driving.map((item) => (
                  <span key={item} className="chip normal-case tracking-normal">
                    <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Snapshot card */}
          <Reveal delay={0.12} className="relative lg:sticky lg:top-28">
            <div
              className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-accent/15 via-transparent to-accent2/15 blur-xl"
              aria-hidden="true"
            />
            <div className="card-base overflow-hidden">
              <div className="flex items-center justify-between gap-3 border-b border-line/10 px-6 py-5 sm:px-8">
                <div className="flex items-center gap-3">
                  <span className="icon-tile h-10 w-10 text-accent2">
                    <UserRound className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold tracking-tight">Profile snapshot</p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      Who I am, at a glance
                    </p>
                  </div>
                </div>
                <span className="hidden rounded-full border border-accent/25 bg-accent/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-accent sm:inline-flex">
                  First Year
                </span>
              </div>

              <div className="grid gap-x-6 gap-y-5 px-6 py-6 sm:grid-cols-2 sm:px-8 sm:py-7">
                {facts.map((fact) => (
                  <div key={fact.label} className={fact.wide ? 'sm:col-span-2' : ''}>
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line/10 bg-surface2/70 text-accent">
                        <fact.icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                          {fact.label}
                        </p>
                        <p className="mt-1 text-sm font-medium leading-snug text-text">{fact.value}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="relative mx-4 mb-4 overflow-hidden rounded-2xl border border-accent/15 bg-gradient-to-br from-accent/12 via-surface2/60 to-accent2/10 p-5 sm:mx-6 sm:mb-6 sm:p-6">
                <Quote
                  className="absolute -right-2 -top-2 h-20 w-20 text-accent/10"
                  strokeWidth={1}
                  aria-hidden="true"
                />
                <div className="relative flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-accent2">
                  <Target className="h-3.5 w-3.5" aria-hidden="true" />
                  Long-term ambition
                </div>
                <p className="relative mt-3 font-display text-lg font-medium leading-snug tracking-[-0.015em] sm:text-xl">
                  Become a professional{' '}
                  <span className="text-gradient-accent">Data Scientist</span> and contribute to
                  meaningful technological innovations.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
