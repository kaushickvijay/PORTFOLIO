import { Languages as LanguagesIcon, PencilLine } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { profile } from '../data/profile';

export function Languages() {
  const languages = profile.languages;

  return (
    <section id="languages" className="relative pb-20 sm:pb-24 lg:pb-28">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-14">
          <SectionHeading
            index="10"
            eyebrow="Languages"
            title={
              <>
                Languages <span className="text-gradient">I speak.</span>
              </>
            }
            description="This space is kept for spoken languages and proficiency levels. They will be added by me — no language is assumed."
          />

          <Reveal delay={0.1}>
            <div className="card-base relative overflow-hidden p-5 sm:p-7">
              <div
                className="absolute inset-0"
                style={{
                  background: 'radial-gradient(ellipse at 100% 0%, rgb(var(--accent-2) / 0.12), transparent 60%)',
                }}
                aria-hidden="true"
              />
              <div className="relative flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="icon-tile h-10 w-10 text-accent2">
                    <LanguagesIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="font-display text-sm font-semibold tracking-tight">Spoken languages</p>
                </div>
                <span className="chip">Editable list</span>
              </div>

              {languages.length > 0 ? (
                <ul className="relative mt-5 grid gap-3 sm:grid-cols-2">
                  {languages.map((language) => (
                    <li
                      key={language.name}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-line/[0.07] bg-surface2/45 p-4"
                    >
                      <span className="font-display text-base font-semibold tracking-tight">{language.name}</span>
                      <span className="rounded-full border border-accent/25 bg-accent/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-accent">
                        {language.level}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="relative mt-5 grid gap-3 sm:grid-cols-2">
                  {['Language 01', 'Language 02'].map((slot) => (
                    <li
                      key={slot}
                      className="placeholder-block flex items-center justify-between gap-3 px-4 py-3.5"
                    >
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{slot}</p>
                        <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm italic text-muted">
                          <PencilLine className="h-3.5 w-3.5 text-accent2" aria-hidden="true" />
                          Name to be added
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full border border-line/15 bg-surface/50 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                        Proficiency: TBA
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              <p className="relative mt-4 text-xs leading-relaxed text-muted">
                Language names and proficiency levels are entered by me in the portfolio data file. Nothing is
                assumed on my behalf.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
