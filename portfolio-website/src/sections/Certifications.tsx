import { ArrowUpRight, Eye, PencilLine } from 'lucide-react';
import { useCallback, useMemo, useState } from 'react';
import { CertificateArt } from '../components/CertificateArt';
import { Modal } from '../components/Modal';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { certifications, type Certificate } from '../data/certifications';

function DetailField({ label, value, full = false }: { label: string; value?: string; full?: boolean }) {
  return (
    <div className={`rounded-xl border border-line/10 bg-surface2/40 px-4 py-3 ${full ? 'sm:col-span-2' : ''}`}>
      <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{label}</dt>
      <dd className={`mt-1.5 text-sm leading-relaxed ${value ? 'font-medium text-text' : 'italic text-muted'}`}>
        {value || 'To be added'}
      </dd>
    </div>
  );
}

export function Certifications() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState<Certificate | null>(null);
  const closeModal = useCallback(() => setSelected(null), []);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(certifications.map((item) => item.category)))],
    [],
  );
  const filtered = filter === 'All' ? certifications : certifications.filter((item) => item.category === filter);
  const selectedIndex = selected ? certifications.findIndex((item) => item.id === selected.id) : 0;

  const countFor = (category: string) =>
    category === 'All'
      ? certifications.length
      : certifications.filter((item) => item.category === category).length;

  return (
    <section id="certifications" className="section">
      <div className="container-x">
        <SectionHeading
          index="05"
          eyebrow="Certifications"
          title={
            <>
              Certifications &amp; <span className="text-gradient">learning activities.</span>
            </>
          }
          description="Courses, programmes and learning activities I have taken part in. Exact titles, dates and verification links appear only after the real certificate is uploaded."
        />

        {/* Filters */}
        <Reveal delay={0.08} className="mt-8">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter certifications by category">
            {categories.map((category) => {
              const isActive = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-all duration-300 ${
                    isActive
                      ? 'border-transparent bg-gradient-to-r from-accent to-accent2 text-white shadow-glow-sm'
                      : 'border-line/10 bg-surface/50 text-muted hover:border-accent/35 hover:text-text'
                  }`}
                >
                  {category}
                  <span
                    className={`font-mono text-[10px] ${isActive ? 'text-white/75' : 'text-muted/70'}`}
                  >
                    {countFor(category)}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Gallery */}
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((certificate) => {
            const originalIndex = certifications.findIndex((item) => item.id === certificate.id);
            const previewableTitle = certificate.title || 'Certificate title — to be added';
            return (
              <Reveal key={certificate.id} delay={(originalIndex % 3) * 0.06} className="h-full">
                <article className="card-base card-hover group flex h-full flex-col overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setSelected(certificate)}
                    className="relative block w-full overflow-hidden text-left"
                    aria-label={`Preview ${certificate.organization} certificate`}
                    aria-haspopup="dialog"
                  >
                    <CertificateArt
                      certificate={certificate}
                      index={originalIndex}
                      className="aspect-[16/10] w-full rounded-none border-0 border-b border-line/10"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                      <span className="btn btn-primary btn-sm">
                        <Eye className="h-4 w-4" aria-hidden="true" />
                        Quick preview
                      </span>
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="chip">{certificate.category}</span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                        Cert / {String(originalIndex + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-semibold leading-tight tracking-[-0.02em]">
                      {certificate.organization}
                    </h3>
                    <p
                      className={`mt-1.5 text-sm leading-relaxed ${
                        certificate.title ? 'text-muted' : 'italic text-muted/80'
                      }`}
                    >
                      {certificate.titleIsPlaceholder && certificate.title
                        ? `${certificate.title} · exact title to be confirmed`
                        : previewableTitle}
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-line/10 pt-3 text-xs">
                      <span className="text-muted">Completed</span>
                      <span className={certificate.date ? 'font-medium text-text' : 'text-muted'}>
                        {certificate.date || 'To be added'}
                      </span>
                    </div>

                    <div className="mt-auto pt-4">
                      <button
                        type="button"
                        onClick={() => setSelected(certificate)}
                        className="btn btn-ghost btn-sm w-full"
                        aria-haspopup="dialog"
                      >
                        <Eye className="h-4 w-4" aria-hidden="true" />
                        Preview certificate
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.08} className="mt-6">
          <p className="flex items-start gap-2 text-xs leading-relaxed text-muted">
            <PencilLine className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent2" aria-hidden="true" />
            Certificate images, titles, completion dates and verification links are marked
            &ldquo;To be added&rdquo; until the actual documents are uploaded. Nothing is assumed.
          </p>
        </Reveal>
      </div>

      {/* Preview dialog */}
      <Modal
        open={selected !== null}
        onClose={closeModal}
        title={selected?.organization ?? ''}
        eyebrow={selected ? `Certificate preview / ${selected.category}` : undefined}
        maxWidth="max-w-2xl"
      >
        {selected && (
          <div>
            <CertificateArt
              certificate={selected}
              index={selectedIndex}
              className="h-56 w-full sm:h-72"
            />

            {(!selected.image || !selected.title || !selected.date || !selected.verificationUrl) && (
              <div className="placeholder-block mt-5 flex items-start gap-2.5 px-4 py-3 text-xs leading-relaxed text-muted">
                <PencilLine className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent2" aria-hidden="true" />
                <span>
                  This certificate entry is not complete yet. Missing items are shown as &ldquo;To be
                  added&rdquo; below. Only the organization and activity name are confirmed.
                </span>
              </div>
            )}

            <dl className="mt-5 grid gap-3 sm:grid-cols-2">
              <DetailField label="Issuing organization" value={selected.organization} />
              <DetailField label="Category" value={selected.category} />
              <DetailField
                label="Certificate title"
                value={
                  selected.title
                    ? selected.titleIsPlaceholder
                      ? `${selected.title} (exact title to be confirmed)`
                      : selected.title
                    : undefined
                }
              />
              <DetailField label="Completion date" value={selected.date || undefined} />
              <DetailField label="Credential verification" value={selected.verificationUrl || undefined} full />
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {selected.verificationUrl && (
                <a
                  href={selected.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  Verify credential
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={closeModal}
                className={`btn btn-ghost btn-sm ${selected.verificationUrl ? '' : 'ml-auto'}`}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
