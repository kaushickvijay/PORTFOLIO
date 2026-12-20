import { ArrowUpRight, Award, Eye, Github, PencilLine, PlayCircle } from 'lucide-react';
import { useCallback, useState } from 'react';
import { Modal } from '../components/Modal';
import { ProjectArt } from '../components/ProjectArt';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { projects, type Project } from '../data/projects';

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const closeModal = useCallback(() => setSelected(null), []);

  return (
    <section id="projects" className="section">
      <div className="container-x">
        <SectionHeading
          index="04"
          eyebrow="Projects"
          title={
            <>
              Built to solve <span className="text-gradient">real problems.</span>
            </>
          }
          description="Practical prototypes from my first year. Open any project to see the problem, the idea and what comes next. Only confirmed details are shown."
        />

        <div className="mt-12 space-y-7">
          {projects.map((project, index) => {
            const artOnRight = index % 2 === 1;
            return (
              <Reveal key={project.id} delay={index * 0.08}>
                <article className="card-base card-hover group overflow-hidden">
                  <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
                    {/* Cover */}
                    <div className={`p-4 sm:p-5 ${artOnRight ? 'lg:order-2' : ''}`}>
                      <ProjectArt
                        motif={project.motif}
                        image={project.image}
                        title={project.title}
                        className="h-64 w-full sm:h-80 lg:h-full lg:min-h-[420px]"
                      />
                    </div>

                    {/* Content */}
                    <div className={`flex flex-col p-6 pt-2 sm:p-8 sm:pt-4 lg:p-10 ${artOnRight ? 'lg:order-1' : ''}`}>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="font-mono text-xs uppercase tracking-[0.22em] text-accent2">
                          Project <span className="text-muted">/</span> {project.number}
                        </span>
                        {project.achievement ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-amber-700 dark:text-amber-300">
                            <Award className="h-3.5 w-3.5" aria-hidden="true" />
                            {project.achievement}
                          </span>
                        ) : (
                          <span className="chip">First-year project</span>
                        )}
                      </div>

                      <h3 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-4xl">
                        {project.title}
                      </h3>

                      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
                        {project.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span key={tag} className="chip">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                          {project.details.length} case-study sections
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent2" aria-hidden="true" />
                          Details updated as confirmed
                        </span>
                      </div>

                      <div className="mt-8 flex flex-wrap items-center gap-2.5 pt-2 lg:mt-auto lg:pt-8">
                        <button
                          type="button"
                          onClick={() => setSelected(project)}
                          className="btn btn-primary btn-sm group/btn"
                          aria-haspopup="dialog"
                        >
                          <Eye className="h-4 w-4" aria-hidden="true" />
                          View Details
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </button>

                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-ghost btn-sm"
                          >
                            <Github className="h-4 w-4" aria-hidden="true" />
                            GitHub
                          </a>
                        ) : (
                          <button
                            type="button"
                            disabled
                            className="btn btn-ghost btn-sm"
                            title="GitHub link will be added when available"
                          >
                            <Github className="h-4 w-4" aria-hidden="true" />
                            GitHub — to be added
                          </button>
                        )}

                        {project.demoUrl ? (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-ghost btn-sm"
                          >
                            <PlayCircle className="h-4 w-4" aria-hidden="true" />
                            Live Demo
                          </a>
                        ) : (
                          <button
                            type="button"
                            disabled
                            className="btn btn-ghost btn-sm"
                            title="Demo link will be added when available"
                          >
                            <PlayCircle className="h-4 w-4" aria-hidden="true" />
                            Demo — to be added
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1} className="mt-6">
          <p className="flex items-start gap-2 text-xs leading-relaxed text-muted sm:items-center">
            <PencilLine className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent2 sm:mt-0" aria-hidden="true" />
            Some project details are still to be added. Placeholders mark information that is not confirmed
            yet, so nothing is invented.
          </p>
        </Reveal>
      </div>

      {/* Detail dialog */}
      <Modal
        open={selected !== null}
        onClose={closeModal}
        title={selected?.title ?? ''}
        eyebrow={selected ? `Project ${selected.number} / Case Study` : undefined}
        maxWidth="max-w-3xl"
      >
        {selected && (
          <div>
            <ProjectArt
              motif={selected.motif}
              image={selected.image}
              title={selected.title}
              className="h-52 w-full sm:h-64"
            />

            {selected.achievement && (
              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-400/25 bg-amber-400/10 px-4 py-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-400/20 text-amber-700 dark:text-amber-300">
                  <Award className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">
                    Recognition
                  </p>
                  <p className="mt-1 text-sm font-medium text-text">{selected.achievement}</p>
                </div>
              </div>
            )}

            <p className="mt-5 text-[15px] leading-relaxed text-muted">{selected.summary}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {selected.tags.map((tag) => (
                <span key={tag} className="chip">
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-7 divide-y divide-line/10 border-y border-line/10">
              {selected.details.map((block, index) => (
                <div
                  key={block.label}
                  className={`grid gap-2 py-4 sm:grid-cols-[190px_1fr] sm:gap-5 ${
                    block.placeholder ? 'opacity-90' : ''
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 font-mono text-[10px] text-accent2">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-sm font-semibold leading-snug tracking-tight">
                      {block.label}
                    </span>
                  </div>
                  <div>
                    {block.placeholder ? (
                      <div className="placeholder-block px-3.5 py-2.5">
                        <span className="mb-1.5 inline-flex items-center gap-1.5 rounded-full border border-line/15 bg-surface/60 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                          <PencilLine className="h-2.5 w-2.5" aria-hidden="true" />
                          To be added
                        </span>
                        <p className="text-sm leading-relaxed text-muted">{block.text}</p>
                      </div>
                    ) : (
                      <p className="text-sm leading-relaxed text-muted">{block.text}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {selected.githubUrl ? (
                <a href={selected.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
                  <Github className="h-4 w-4" aria-hidden="true" />
                  View on GitHub
                </a>
              ) : (
                <button type="button" disabled className="btn btn-ghost btn-sm">
                  <Github className="h-4 w-4" aria-hidden="true" />
                  GitHub link — to be added
                </button>
              )}
              {selected.demoUrl ? (
                <a href={selected.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
                  <PlayCircle className="h-4 w-4" aria-hidden="true" />
                  Open Live Demo
                </a>
              ) : (
                <button type="button" disabled className="btn btn-ghost btn-sm">
                  <PlayCircle className="h-4 w-4" aria-hidden="true" />
                  Demo link — to be added
                </button>
              )}
              <button type="button" onClick={closeModal} className="btn btn-ghost btn-sm ml-auto">
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
