import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { TechIcon } from '../components/TechIcon';
import { levelStyles, skillGroups } from '../data/skills';

const levels = ['Beginner', 'Learning', 'Intermediate'] as const;

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-x">
        <SectionHeading
          index="03"
          eyebrow="Technical Skills"
          title={
            <>
              Tools I am <span className="text-gradient">learning and using.</span>
            </>
          }
          description="An honest snapshot of where I stand today. Levels are self-assessed, and no percentages are shown — real growth matters more than a number."
          align="center"
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {skillGroups.map((group, groupIndex) => (
            <Reveal key={group.title} delay={groupIndex * 0.07} className="h-full">
              <article className="card-base card-hover flex h-full flex-col p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <TechIcon name={group.icon} className="h-12 w-12 text-lg" />
                  <span className="rounded-full border border-line/10 bg-surface2/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    {group.skills.length} {group.skills.length === 1 ? 'skill' : 'skills'}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.02em]">{group.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{group.description}</p>

                <ul className="mt-5 flex flex-1 flex-col gap-2.5">
                  {group.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="group/skill flex items-center justify-between gap-2 rounded-2xl border border-line/[0.07] bg-surface2/45 p-2.5 pr-3 transition duration-300 hover:border-accent/35 hover:bg-surface2/80"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <TechIcon
                          name={skill.icon}
                          className="h-10 w-10 text-sm transition-transform duration-300 group-hover/skill:scale-105"
                        />
                        <span className="truncate text-sm font-medium text-text">{skill.name}</span>
                      </div>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.1em] ${levelStyles[skill.level]}`}
                      >
                        <span className="h-1 w-1 rounded-full bg-current" aria-hidden="true" />
                        {skill.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15} className="mt-8">
          <div className="card-base flex flex-col items-center justify-between gap-4 px-5 py-4 sm:flex-row sm:px-6">
            <p className="text-center text-[13px] text-muted sm:text-left">
              Always learning. This list grows with me — one skill at a time.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              {levels.map((level) => (
                <span key={level} className="inline-flex items-center gap-2 text-[11px] text-muted">
                  <span
                    className={`h-2 w-2 rounded-full border ${levelStyles[level].split(' ').slice(0, 2).join(' ')}`}
                    aria-hidden="true"
                  />
                  {level}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
