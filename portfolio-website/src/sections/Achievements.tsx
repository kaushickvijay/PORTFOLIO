import { Award, CalendarDays, ImageIcon, Medal, Trophy } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';

function PhotoTile({ src, alt, className = '' }: { src?: string; alt: string; className?: string }) {
  if (src) {
    return (
      <div className={`overflow-hidden rounded-2xl border border-line/10 bg-surface2 ${className}`}>
        <img src={src} alt={alt} className="h-full w-full object-cover" loading="lazy" />
      </div>
    );
  }
  return (
    <div
      className={`placeholder-block flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-accent/10 via-surface2/40 to-accent2/10 p-4 text-center ${className}`}
      role="img"
      aria-label={`${alt} — to be added`}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line/10 bg-surface/60 text-accent2">
        <ImageIcon className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-muted">
        {alt}
        <br />
        To be added
      </span>
    </div>
  );
}

export function Achievements() {
  const achievement = profile.achievement;
  const photos = achievement.photos ?? [];

  return (
    <section id="achievements" className="section">
      <div className="container-x">
        <SectionHeading
          index="06"
          eyebrow="Achievements"
          title={
            <>
              A milestone worth <span className="text-gradient">remembering.</span>
            </>
          }
          description="Recognition for a prototype built to make a difference — and a reason to keep building."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Main award card */}
          <Reveal>
            <article className="card-base relative h-full overflow-hidden p-7 sm:p-9 lg:p-10">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse at 0% 0%, rgb(var(--accent) / 0.22), transparent 55%), radial-gradient(ellipse at 100% 100%, rgb(245 158 11 / 0.14), transparent 55%)',
                }}
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute -bottom-24 -right-4 select-none font-display text-[19rem] font-bold leading-none text-line/[0.045]"
                aria-hidden="true"
              >
                2
              </span>

              <div className="relative">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    Hackathon award
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    <CalendarDays className="h-3.5 w-3.5 text-accent2" aria-hidden="true" />
                    Year: {achievement.year || 'To be added'}
                  </span>
                </div>

                <div className="mt-8 flex items-start gap-5">
                  <div className="relative shrink-0">
                    <span
                      className="absolute inset-0 rounded-2xl bg-amber-400/30 blur-xl"
                      aria-hidden="true"
                    />
                    <span className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 via-amber-500 to-orange-600 text-white shadow-glow-sm sm:h-20 sm:w-20">
                      <Trophy className="h-8 w-8 sm:h-10 sm:w-10" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent2">
                      {achievement.event || 'Event name — to be added'}
                    </p>
                    <h3 className="mt-2 font-display text-4xl font-bold leading-[1.02] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
                      <span className="text-gradient">{achievement.prize}</span>
                    </h3>
                  </div>
                </div>

                <div className="mt-7">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Project</p>
                  <p className="mt-2 font-display text-2xl font-semibold leading-snug tracking-[-0.02em] sm:text-[1.7rem]">
                    {achievement.project}
                  </p>
                  <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
                    {achievement.description}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-2.5 border-t border-line/10 pt-6">
                  <span className="chip">
                    <Medal className="h-3.5 w-3.5 text-amber-500 dark:text-amber-300" aria-hidden="true" />
                    Second Prize
                  </span>
                  <span className="chip">Prototype</span>
                  <span className="chip">Team Hackathon</span>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Event photos */}
          <Reveal delay={0.1}>
            <div className="card-base flex h-full flex-col p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-display text-sm font-semibold tracking-tight">Event gallery</p>
                  <p className="mt-0.5 text-xs text-muted">Photographs from the hackathon</p>
                </div>
                <span className="chip">To be added</span>
              </div>

              <div className="mt-5 flex flex-1 flex-col gap-3">
                <PhotoTile
                  src={photos[0]}
                  alt="Hackathon event photograph"
                  className="aspect-[16/10] w-full"
                />
                <div className="grid grid-cols-2 gap-3">
                  <PhotoTile
                    src={photos[1]}
                    alt="Event photograph 2"
                    className="aspect-square w-full sm:aspect-[4/3]"
                  />
                  <PhotoTile
                    src={photos[2]}
                    alt="Event photograph 3"
                    className="aspect-square w-full sm:aspect-[4/3]"
                  />
                </div>
              </div>

              <p className="mt-5 text-xs leading-relaxed text-muted">
                Event photographs, the full event name and the year will be added here once confirmed.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
