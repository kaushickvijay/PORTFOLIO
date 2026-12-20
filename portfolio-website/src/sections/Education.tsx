import { BookOpen, CalendarDays, GraduationCap, MapPin, PencilLine, Sparkles } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { education } from '../data/education';

const focusAreas = ['Artificial Intelligence', 'Data Science', 'Programming Fundamentals', 'Problem Solving'];

export function Education() {
  return (
    <section id="education" className="section">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          {/* Intro */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              index="02"
              eyebrow="Education"
              title={
                <>
                  Where my journey <span className="text-gradient">begins.</span>
                </>
              }
              description="My academic path so far. Admission year, graduation year and previous education stay easy to update as each milestone is confirmed."
            />

            <Reveal delay={0.12} className="mt-8">
              <div className="card-base p-6">
                <div className="flex items-center gap-2.5">
                  <span className="icon-tile h-9 w-9 text-accent2">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="font-display text-sm font-semibold tracking-tight">Academic focus</p>
                </div>
                <ul className="mt-5 space-y-3">
                  {focusAreas.map((area) => (
                    <li key={area} className="flex items-center gap-3 text-sm text-muted">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/10 text-accent">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                      </span>
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Timeline */}
          <ol className="relative ml-2 space-y-7 border-l border-line/15 pl-7 sm:ml-3 sm:pl-10">
            {education.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.1}>
                <li className="relative">
                  {/* Marker */}
                  <span
                    className={`absolute -left-[37px] top-7 flex h-[18px] w-[18px] items-center justify-center rounded-full border bg-bg sm:-left-[49px] ${
                      item.current ? 'border-accent/50' : 'border-line/20'
                    }`}
                    aria-hidden="true"
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        item.current ? 'bg-gradient-to-br from-accent to-accent2 shadow-glow-sm' : 'bg-muted/40'
                      }`}
                    />
                  </span>

                  <article
                    className={`card-base overflow-hidden p-6 sm:p-8 ${
                      item.placeholder ? 'border-dashed bg-surface/40' : 'card-hover'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] ${
                          item.current
                            ? 'border-accent/25 bg-accent/10 text-accent'
                            : 'border-line/15 bg-surface2/60 text-muted'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${item.current ? 'bg-accent2' : 'bg-muted/50'}`}
                          aria-hidden="true"
                        />
                        {item.current ? 'Currently pursuing' : 'Previous education'}
                      </span>
                      {item.year && (
                        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                          {item.year}
                        </span>
                      )}
                    </div>

                    <h3
                      className={`mt-5 font-display text-2xl font-semibold leading-tight tracking-[-0.025em] sm:text-[1.75rem] ${
                        item.placeholder ? 'text-muted' : 'text-text'
                      }`}
                    >
                      {item.institution}
                    </h3>

                    <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-muted">
                      {item.department && (
                        <span className="inline-flex items-start gap-2">
                          <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                          {item.department}
                        </span>
                      )}
                      {item.location && (
                        <span className="inline-flex items-start gap-2">
                          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent2" aria-hidden="true" />
                          {item.location}
                        </span>
                      )}
                    </div>

                    {item.note && (
                      <p className="mt-4 text-sm leading-relaxed text-muted">{item.note}</p>
                    )}

                    {item.current && (
                      <div className="mt-6 grid gap-3 border-t border-line/10 pt-5 sm:grid-cols-2">
                        <div className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-line/20 bg-surface2/40 px-4 py-3">
                          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                            Admission year
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                            {item.admissionYear || (
                              <>
                                <PencilLine className="h-3 w-3" aria-hidden="true" />
                                To be added
                              </>
                            )}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-line/20 bg-surface2/40 px-4 py-3">
                          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                            Graduation year
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                            {item.graduationYear || (
                              <>
                                <PencilLine className="h-3 w-3" aria-hidden="true" />
                                To be added
                              </>
                            )}
                          </span>
                        </div>
                      </div>
                    )}

                    {item.placeholder && (
                      <div className="placeholder-block mt-5 flex items-center gap-2.5 px-4 py-3 text-xs text-muted">
                        <PencilLine className="h-3.5 w-3.5 shrink-0 text-accent2" aria-hidden="true" />
                        School or previous institution, qualification and years are to be added.
                      </div>
                    )}

                    {item.current && (
                      <div className="mt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                        <CalendarDays className="h-3.5 w-3.5 text-accent2" aria-hidden="true" />
                        Currently in {item.year}
                      </div>
                    )}
                  </article>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
