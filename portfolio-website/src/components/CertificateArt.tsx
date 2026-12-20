import { Award } from 'lucide-react';
import type { Certificate } from '../data/certifications';

const TONES = [
  'from-violet-500/35 via-purple-500/10 to-transparent',
  'from-sky-500/35 via-blue-500/10 to-transparent',
  'from-fuchsia-500/30 via-violet-500/10 to-transparent',
  'from-cyan-500/30 via-sky-500/10 to-transparent',
  'from-indigo-500/35 via-violet-500/10 to-transparent',
];

type Props = {
  certificate: Certificate;
  index?: number;
  className?: string;
};

/**
 * Certificate preview. Shows the uploaded certificate image when available.
 * Otherwise it shows a clearly labelled designed placeholder — no fake certificate is drawn.
 */
export function CertificateArt({ certificate, index = 0, className = '' }: Props) {
  if (certificate.image) {
    return (
      <div className={`relative overflow-hidden rounded-2xl border border-line/10 bg-surface2 ${className}`}>
        <img
          src={certificate.image}
          alt={`${certificate.title || certificate.organization} certificate`}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
    );
  }

  const tone = TONES[index % TONES.length];

  return (
    <div
      className={`relative isolate overflow-hidden rounded-2xl border border-line/10 bg-surface2 ${className}`}
      role="img"
      aria-label={`${certificate.organization} certificate image placeholder`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${tone}`} aria-hidden="true" />
      <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at 50% 45%, transparent 20%, rgb(var(--surface) / 0.6) 100%)' }}
        aria-hidden="true"
      />

      <div className="relative flex h-full flex-col items-center justify-center gap-3 px-4 py-8 text-center">
        <span className="absolute left-4 top-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          CERT / {String(index + 1).padStart(2, '0')}
        </span>
        <span className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-line/10 bg-surface/60 text-accent2 backdrop-blur">
          <Award className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <span className="font-display text-5xl font-bold tracking-tight text-gradient-accent sm:text-6xl">
          {certificate.mark}
        </span>
        <span className="font-display text-sm font-semibold text-text">{certificate.organization}</span>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex justify-center p-4">
        <span className="rounded-full border border-dashed border-line/25 bg-surface/65 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted backdrop-blur">
          Certificate image • to be added
        </span>
      </div>
    </div>
  );
}
