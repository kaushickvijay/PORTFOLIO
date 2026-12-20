import { Activity, ShieldAlert, Siren } from 'lucide-react';

type Props = {
  motif: 'sos' | 'quake';
  image?: string;
  title: string;
  className?: string;
};

/**
 * Project cover. Uses the real image when one is provided in src/data/projects.ts.
 * Until then it shows a designed placeholder that is clearly labelled.
 */
export function ProjectArt({ motif, image, title, className = '' }: Props) {
  if (image) {
    return (
      <div className={`relative overflow-hidden rounded-2xl border border-line/10 bg-surface2 ${className}`}>
        <img src={image} alt={title} className="h-full w-full object-cover" loading="lazy" />
      </div>
    );
  }

  const sos = motif === 'sos';

  return (
    <div
      className={`relative isolate overflow-hidden rounded-2xl border border-line/10 ${
        sos
          ? 'bg-[radial-gradient(circle_at_28%_25%,rgba(168,85,247,0.38),transparent_55%),radial-gradient(circle_at_78%_78%,rgba(236,72,153,0.24),transparent_52%)]'
          : 'bg-[radial-gradient(circle_at_30%_25%,rgba(56,189,248,0.36),transparent_55%),radial-gradient(circle_at_78%_75%,rgba(124,58,237,0.34),transparent_55%)]'
      } ${className}`}
      role="img"
      aria-label={`${title} — project image placeholder`}
    >
      <div className="absolute inset-0 bg-surface2/70" aria-hidden="true" />
      <div className="bg-grid absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, transparent 30%, rgb(var(--surface) / 0.55) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Top meta row */}
      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between p-5">
        <span className="chip bg-surface/60 backdrop-blur">
          {sos ? 'FIG. 01 / SAFETY' : 'FIG. 02 / DISASTER TECH'}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          {sos ? 'SOS • ALERT' : 'ALARM • PROTOTYPE'}
        </span>
      </div>

      {/* Centre artwork */}
      <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
        {sos ? (
          <div className="relative flex h-56 w-56 items-center justify-center">
            <span className="absolute inset-0 rounded-full border border-fuchsia-400/25" />
            <span className="absolute inset-7 rounded-full border border-fuchsia-400/20" />
            <span className="absolute inset-14 rounded-full border border-accent/30 bg-accent/10 backdrop-blur-sm" />
            <span className="absolute inset-14 rounded-full border border-accent/40 animate-pulse-ring" />
            <div className="relative flex h-24 w-24 items-center justify-center rounded-[1.75rem] bg-gradient-to-br from-violet-500 via-fuchsia-500 to-purple-700 shadow-glow">
              <Siren className="h-10 w-10 text-white" strokeWidth={1.6} />
            </div>
            <span className="absolute left-2 top-10 flex h-9 w-9 items-center justify-center rounded-full border border-line/10 bg-surface/70 text-fuchsia-400 backdrop-blur">
              <ShieldAlert className="h-4 w-4" />
            </span>
            <span className="absolute bottom-8 right-3 font-display text-xs font-semibold tracking-[0.32em] text-fuchsia-300/80">
              SOS
            </span>
          </div>
        ) : (
          <div className="relative flex h-56 w-full items-center justify-center">
            <svg
              className="absolute inset-x-0 top-1/2 h-28 w-full -translate-y-1/2"
              viewBox="0 0 600 110"
              preserveAspectRatio="none"
              fill="none"
            >
              <path
                d="M0 58 H170 L188 58 L198 34 L210 84 L222 14 L236 96 L248 42 L258 58 H340 L352 58 L362 40 L374 76 L386 24 L398 86 L410 48 L422 58 H600"
                stroke="url(#quake-line)"
                strokeWidth="2.2"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="quake-line" x1="0" y1="0" x2="600" y2="0" gradientUnits="userSpaceOnUse">
                  <stop stopColor="rgb(56 189 248 / 0)" />
                  <stop offset="0.25" stopColor="rgb(56 189 248 / 0.9)" />
                  <stop offset="0.7" stopColor="rgb(167 139 250 / 0.95)" />
                  <stop offset="1" stopColor="rgb(167 139 250 / 0)" />
                </linearGradient>
              </defs>
            </svg>
            <div className="relative flex h-32 w-32 items-center justify-center">
              <span className="absolute inset-0 rounded-full border border-cyan-400/25" />
              <span className="absolute -inset-5 rounded-full border border-cyan-400/15" />
              <span className="absolute -inset-11 rounded-full border border-accent/10" />
              <div className="flex h-20 w-20 items-center justify-center rounded-[1.5rem] bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-600 shadow-glow">
                <Activity className="h-9 w-9 text-white" strokeWidth={1.8} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom label */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 p-5">
        <span className="rounded-full border border-dashed border-line/25 bg-surface/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted backdrop-blur">
          Project image • to be added
        </span>
      </div>
    </div>
  );
}
