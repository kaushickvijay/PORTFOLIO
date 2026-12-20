import { ArrowDownRight, ArrowRight, Compass, Rocket } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { TechIcon } from '../components/TechIcon';
import { currentLearning, futureLearning, type LearningItem } from '../data/learning';

function LearningRow({ item, index, upcoming = false }: { item: LearningItem; index: number; upcoming?: boolean }) {
  return (
    <li className="group relative flex gap-4 rounded-2xl border border-line/[0.07] bg-surface2/40 p-4 transition duration-300 hover:border-accent/30 hover:bg-surface2/75">
      <div className="relative">
        <TechIcon
          name={item.icon}
          className={`h-11 w-11 text-sm transition-transform duration-300 group-hover:scale-105 ${
            upcoming ? 'opacity-80' : ''
          }`}
        />
        {!upcoming && (
          <span
            className="absolute -right-1 -top-1 flex h-3 w-3 items-center justify-center rounded-full bg-bg"
            aria-hidden="true"
          >
            <span className="h-2 w-2 rounded-full bg-accent2 shadow-[0_0_10px_rgb(var(--accent-2))]" />
          </span>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1.5">
          <h3 className="font-display text-base font-semibold leading-snug tracking-[-0.01em]">
            {item.title}
          </h3>
          <span
            className={`rounded-full border px-2.5 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.12em] ${
              upcoming
                ? 'border-line/15 bg-surface/50 text-muted'
                : 'border-accent/25 bg-accent/10 text-accent'
            }`}
          >
            {upcoming ? 'Planned' : 'Exploring now'}
          </span>
        </div>
        <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{item.description}</p>
      </div>
      <span
        className="hidden self-center font-mono text-[10px] text-muted/60 sm:block"
        aria-hidden="true"
      >
        {String(index + 1).padStart(2, '0')}
      </span>
    </li>
  );
}

export function Learning() {
  return (
    <section id="learning" className="section">
      <div className="container-x">
        <SectionHeading
          index="07"
          eyebrow="Currently Learning"
          title={
            <>
              The learning <span className="text-gradient">never stops.</span>
            </>
          }
          description="What I am exploring now and what I plan to learn next. No completion percentages — only honest direction and steady progress."
          align="center"
        />

        <div className="relative mt-12 grid items-start gap-5 lg:grid-cols-2 lg:gap-6">
          {/* Current */}
          <Reveal>
            <div className="card-base relative h-full overflow-hidden p-5 sm:p-7">
              <div
                className="absolute inset-x-0 top-0 h-28"
                style={{
                  background: 'radial-gradient(ellipse at 20% 0%, rgb(var(--accent) / 0.22), transparent 70%)',
                }}
                aria-hidden="true"
              />
              <div className="relative flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="icon-tile h-11 w-11 text-accent">
                    <Compass className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent2">Now</p>
                    <h3 className="mt-0.5 font-display text-xl font-semibold tracking-[-0.02em]">
                      Currently exploring
                    </h3>
                  </div>
                </div>
                <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:block">
                  {currentLearning.length} areas
                </span>
              </div>

              <ol className="relative mt-6 space-y-3">
                {currentLearning.map((item, index) => (
                  <LearningRow key={item.title} item={item} index={index} />
                ))}
              </ol>
            </div>
          </Reveal>

          {/* Upcoming */}
          <Reveal delay={0.1}>
            <div className="card-base relative h-full overflow-hidden p-5 sm:p-7">
              <div
                className="absolute inset-x-0 top-0 h-28"
                style={{
                  background: 'radial-gradient(ellipse at 20% 0%, rgb(var(--accent-2) / 0.18), transparent 70%)',
                }}
                aria-hidden="true"
              />
              <div className="relative flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="icon-tile h-11 w-11 text-accent2">
                    <Rocket className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent2">Next</p>
                    <h3 className="mt-0.5 font-display text-xl font-semibold tracking-[-0.02em]">
                      Future learning interests
                    </h3>
                  </div>
                </div>
                <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:block">
                  {futureLearning.length} areas
                </span>
              </div>

              <div className="relative mt-6 rounded-2xl border border-dashed border-line/15 bg-surface2/25 px-4 py-3">
                <p className="flex items-center gap-2 text-xs leading-relaxed text-muted">
                  <ArrowDownRight className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                  After building stronger fundamentals, these are the next steps on my roadmap.
                </p>
              </div>

              <ol className="relative mt-4 space-y-3">
                {futureLearning.map((item, index) => (
                  <LearningRow key={item.title} item={item} index={index} upcoming />
                ))}
              </ol>

              <div className="mt-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                <span>Fundamentals</span>
                <ArrowRight className="h-3 w-3 text-accent" aria-hidden="true" />
                <span>Python &amp; Java</span>
                <ArrowRight className="h-3 w-3 text-accent" aria-hidden="true" />
                <span className="text-accent2">Web</span>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="mt-6">
          <p className="text-center text-xs leading-relaxed text-muted">
            Progress is measured by the projects I build and the problems I can solve — not by percentages.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
