import { ArrowUpRight, CheckCircle2, Compass, Sparkles, Target } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';

export function CareerGoals() {
  return (
    <section id="career-goals" className="relative pb-14 sm:pb-16 lg:pb-20">
      <div className="container-x">
        <SectionHeading
          index="08"
          eyebrow="Career Goals"
          title={
            <>
              Where I am <span className="text-gradient">headed.</span>
            </>
          }
          description="One clear destination, and the habits that will take me there."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Main goal */}
          <Reveal>
            <article className="card-base relative flex h-full flex-col justify-between overflow-hidden p-7 sm:p-9">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse at 100% 0%, rgb(var(--accent) / 0.28), transparent 58%), radial-gradient(ellipse at 0% 100%, rgb(var(--accent-2) / 0.18), transparent 55%)',
                }}
                aria-hidden="true"
              />
              <div
                className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-line/10"
                aria-hidden="true"
              />
              <div
                className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-accent/20"
                aria-hidden="true"
              />

              <div className="relative">
                <div className="flex items-center justify-between gap-3">
                  <span className="eyebrow">
                    <Target className="h-3.5 w-3.5" aria-hidden="true" />
                    Primary goal
                  </span>
                  <span className="icon-tile h-10 w-10 text-accent">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="mt-8 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.03em] sm:text-4xl">
                  Become a professional{' '}
                  <span className="text-gradient">Data Scientist.</span>
                </h3>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
                  I want to turn data into clear insight and build technology that helps people. Every
                  skill I learn and every project I finish moves me closer to that goal.
                </p>
              </div>

              <div className="relative mt-8 flex flex-wrap items-center gap-2 border-t border-line/10 pt-6">
                {['Learn', 'Build', 'Solve', 'Grow'].map((step, index) => (
                  <span key={step} className="flex items-center gap-2">
                    <span className="chip normal-case tracking-normal">{step}</span>
                    {index < 3 && <ArrowUpRight className="h-3.5 w-3.5 text-accent/70" aria-hidden="true" />}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>

          {/* Supporting goals */}
          <Reveal delay={0.1}>
            <div className="card-base h-full p-5 sm:p-7">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-4 w-4 text-accent2" aria-hidden="true" />
                <p className="font-display text-sm font-semibold tracking-tight">Supporting goals</p>
              </div>

              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {profile.goals.supporting.map((goal, index) => (
                  <li
                    key={goal}
                    className="group flex items-start gap-3 rounded-2xl border border-line/[0.07] bg-surface2/40 p-4 transition duration-300 hover:border-accent/30 hover:bg-surface2/75"
                  >
                    <span className="mt-0.5 font-mono text-[10px] text-accent2">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium leading-snug text-text">{goal}</p>
                    </div>
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-muted/50 transition-colors duration-300 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
