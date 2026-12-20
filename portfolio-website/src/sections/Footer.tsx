import { ArrowUp, Github, Mail, MapPin } from 'lucide-react';
import { navItems, profile } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';

const primaryLinks = navItems.slice(0, 5);
const secondaryLinks = navItems.slice(5);

export function Footer() {
  const reduced = useReducedMotion();
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-line/10 bg-surface/30 backdrop-blur-md">
      <div className="container-x py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-[1.3fr_0.8fr_0.8fr_1fr]">
          {/* Brand */}
          <div>
            <a href="#home" className="inline-flex items-center gap-2.5" aria-label={`${profile.name} — back to home`}>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent2 font-display text-xs font-bold text-white shadow-glow-sm">
                {profile.monogram}
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-base font-semibold tracking-tight">{profile.name}</span>
                <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                  {profile.title}
                </span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Building tomorrow through code, creativity and intelligence.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line/10 bg-surface2/60 font-display text-[11px] font-bold text-muted transition hover:border-accent/40 hover:text-accent2"
                aria-label="LinkedIn profile (opens in a new tab)"
              >
                in
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line/10 bg-surface2/60 text-muted transition hover:border-accent/40 hover:text-accent2"
                aria-label="Send an email"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              {profile.githubUrl ? (
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-line/10 bg-surface2/60 text-muted transition hover:border-accent/40 hover:text-accent2"
                  aria-label="GitHub profile (opens in a new tab)"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <span
                  className="flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-full border border-dashed border-line/15 text-muted/50"
                  title="GitHub link to be added"
                  aria-label="GitHub link to be added"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                </span>
              )}
            </div>
          </div>

          {/* Explore */}
          <nav aria-label="Footer explore">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {primaryLinks.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="text-sm text-muted transition-colors hover:text-accent2">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* More */}
          <nav aria-label="Footer more">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">More</p>
            <ul className="mt-4 space-y-2.5">
              {secondaryLinks.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="text-sm text-muted transition-colors hover:text-accent2">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#career-goals" className="text-sm text-muted transition-colors hover:text-accent2">
                  Career Goals
                </a>
              </li>
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">Get in touch</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="break-all text-muted transition-colors hover:text-accent2"
                >
                  {profile.email}
                </a>
              </li>
              <li className="flex items-start gap-2 text-muted">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent2" aria-hidden="true" />
                Coimbatore, Tamil Nadu, India
              </li>
              <li className="flex items-center gap-2 font-mono text-[11px] text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                {profile.domain}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-line/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs leading-relaxed text-muted">
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="text-xs leading-relaxed text-muted">
            Built with React, TypeScript, Tailwind CSS &amp; Framer Motion.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-accent2"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
