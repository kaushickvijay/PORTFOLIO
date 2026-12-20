import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Award, Code2, Mail, MapPin, Send, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ResumeButton } from '../components/ResumeButton';
import { profile } from '../data/profile';
import { useReducedMotion as useSiteReducedMotion } from '../hooks/useReducedMotion';

const ROLES = profile.roles;

const MARQUEE_ITEMS = [
  'Artificial Intelligence',
  'Data Science',
  'C Programming',
  'Problem Solving',
  'Practical Projects',
  'Continuous Learning',
  'Technology Enthusiast',
];

/** Typewriter that types each role, pauses, deletes it and moves to the next. */
function useTypewriter(words: string[], enabled: boolean) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const word = words[wordIndex % words.length];

    if (!deleting && text === word) {
      const hold = window.setTimeout(() => setDeleting(true), 1700);
      return () => window.clearTimeout(hold);
    }
    if (deleting && text === '') {
      const pause = window.setTimeout(() => {
        setDeleting(false);
        setWordIndex((index) => (index + 1) % words.length);
      }, 280);
      return () => window.clearTimeout(pause);
    }

    const delay = deleting ? 34 : 68;
    const timer = window.setTimeout(() => {
      setText(deleting ? word.slice(0, Math.max(0, text.length - 1)) : word.slice(0, text.length + 1));
    }, delay);
    return () => window.clearTimeout(timer);
  }, [text, deleting, wordIndex, words, enabled]);

  return text;
}

export function Hero() {
  const reducedMotion = useReducedMotion();
  const siteReduced = useSiteReducedMotion();
  const typed = useTypewriter(ROLES, !siteReduced);
  const roleText = siteReduced ? ROLES[0] : typed;

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
  };
  const item = reducedMotion
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 26 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
      };

  return (
    <section id="home" className="relative overflow-hidden pb-0 pt-28 sm:pt-32 lg:pt-36">
      <div className="container-x relative">
        <div className="grid items-center gap-14 pb-16 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10 lg:pb-20 xl:gap-16">
          {/* Copy */}
          <motion.div variants={container} initial="hidden" animate="show" className="relative z-10">
            <motion.div variants={item}>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-line/10 bg-surface/55 py-1.5 pl-2 pr-4 text-xs text-muted backdrop-blur-md">
                <span className="flex items-center gap-1.5 rounded-full bg-accent/15 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-accent2">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent2 opacity-70" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent2" />
                  </span>
                  First Year
                </span>
                AI &amp; Data Science
                <span className="hidden text-muted/50 sm:inline">•</span>
                <span className="hidden sm:inline">Coimbatore, India</span>
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-6 font-display text-[clamp(2.35rem,11.5vw,6.3rem)] font-bold uppercase leading-[0.9] tracking-[-0.055em]"
            >
              <span className="block text-text">D Kaushick</span>
              <span className="mt-1 block text-gradient">Vijay</span>
            </motion.h1>

            <motion.div variants={item} className="mt-6">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.28em] text-muted sm:text-[11px]">
                {profile.title} <span className="text-accent">/</span> {profile.tagline}
              </p>
              <p className="mt-3 flex min-h-[2.1rem] items-center font-display text-xl font-semibold tracking-tight sm:text-2xl">
                <span className="mr-2.5 font-mono text-base font-normal text-accent">&#123;</span>
                <span className="text-gradient-accent">{roleText}</span>
                {!siteReduced && <span className="caret" aria-hidden="true" />}
                <span className="ml-2.5 font-mono text-base font-normal text-accent">&#125;</span>
                <span className="sr-only">Roles: {ROLES.join(', ')}</span>
              </p>
            </motion.div>

            <motion.p
              variants={item}
              className="mt-7 max-w-2xl font-display text-[1.55rem] font-medium leading-[1.22] tracking-[-0.025em] sm:text-[1.9rem] lg:text-[2.05rem]"
            >
              Building Tomorrow Through{' '}
              <span className="text-gradient">Code, Creativity</span> and{' '}
              <span className="text-gradient-accent">Intelligence.</span>
            </motion.p>

            <motion.p variants={item} className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
              {profile.hero.intro}
            </motion.p>

            <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn btn-primary group">
                Explore My Projects
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
              <a href="#contact" className="btn btn-ghost group">
                <Send className="h-4 w-4 text-accent2" aria-hidden="true" />
                Contact Me
              </a>
              <ResumeButton className="btn" label="Download Resume" />
            </motion.div>

            <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex items-center gap-2"
                aria-label="LinkedIn profile (opens in a new tab)"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line/10 bg-surface/60 font-display text-[11px] font-bold text-accent2">
                  in
                </span>
                LinkedIn
              </a>
              <a href={`mailto:${profile.email}`} className="link-underline inline-flex items-center gap-2 break-all">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line/10 bg-surface/60">
                  <Mail className="h-3.5 w-3.5 text-accent2" aria-hidden="true" />
                </span>
                {profile.email}
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                Coimbatore, Tamil Nadu
              </span>
            </motion.div>
          </motion.div>

          {/* Visual */}
          <motion.div
            className="relative mx-auto w-full max-w-[440px] lg:max-w-none"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Decorative orbit + glow */}
            <div
              className="absolute left-1/2 top-1/2 -z-10 h-[112%] w-[112%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-3xl"
              style={{ background: 'radial-gradient(circle, rgb(var(--accent) / 0.4), transparent 68%)' }}
              aria-hidden="true"
            />
            <div
              className="absolute left-1/2 top-1/2 -z-10 hidden h-[118%] w-[118%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-line/15 sm:block motion-safe:animate-[spin_60s_linear_infinite]"
              aria-hidden="true"
            />

            <div className="relative mx-auto w-[84%] max-w-[380px] sm:w-[78%]">
              <div className="rounded-[2.6rem] bg-gradient-to-br from-accent/70 via-line/15 to-accent2/70 p-[1.5px] shadow-soft">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border border-line/10 bg-surface">
                  {profile.profilePhoto ? (
                    <img
                      src={profile.profilePhoto}
                      alt={`Portrait of ${profile.name}`}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-6 text-center">
                      <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            'radial-gradient(circle at 50% 34%, rgb(var(--accent) / 0.34), transparent 60%), radial-gradient(circle at 50% 100%, rgb(var(--accent-2) / 0.18), transparent 55%)',
                        }}
                        aria-hidden="true"
                      />

                      <span className="absolute left-5 top-5 font-mono text-[9px] uppercase tracking-[0.24em] text-muted">
                        Portfolio
                      </span>
                      <span className="absolute right-5 top-5 font-mono text-[9px] uppercase tracking-[0.24em] text-muted">
                        01 / ID
                      </span>

                      <div className="relative flex h-44 w-44 items-center justify-center sm:h-48 sm:w-48">
                        <span className="absolute inset-0 rounded-full border border-line/15" />
                        <span className="absolute inset-4 rounded-full border border-accent/25" />
                        <span className="absolute inset-8 rounded-full bg-accent/10 backdrop-blur-sm" />
                        <span className="relative font-display text-[3.4rem] font-bold leading-none tracking-[-0.06em] text-gradient sm:text-6xl">
                          {profile.monogram}
                        </span>
                        <span className="absolute -right-1 top-7 flex h-9 w-9 items-center justify-center rounded-full border border-line/10 bg-surface/80 text-accent2 shadow-soft backdrop-blur">
                          <Code2 className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="absolute -left-2 bottom-8 flex h-9 w-9 items-center justify-center rounded-full border border-line/10 bg-surface/80 text-accent shadow-soft backdrop-blur">
                          <Sparkles className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>

                      <p className="relative mt-6 font-display text-lg font-semibold tracking-tight">
                        D Kaushick Vijay
                      </p>
                      <p className="relative mt-1 text-xs text-muted">AI &amp; Data Science Student</p>

                      <span className="relative mt-5 rounded-full border border-dashed border-line/25 bg-surface/55 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted backdrop-blur">
                        Profile photo • to be added
                      </span>
                    </div>
                  )}

                  {/* Bottom identity strip */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/60 to-transparent px-5 pb-5 pt-12 text-white">
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/60">Based in</p>
                      <p className="mt-0.5 text-xs font-medium">Coimbatore, India</p>
                    </div>
                    <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/60">
                      KPR • AI &amp; DS
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating chips */}
              <div className="absolute -left-5 top-10 hidden animate-float sm:block lg:-left-14">
                <div className="flex items-center gap-2.5 rounded-2xl border border-line/10 bg-surface/80 px-3.5 py-2.5 shadow-soft backdrop-blur-xl">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="leading-tight">
                    <p className="text-xs font-semibold">AI &amp; Data Science</p>
                    <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">First Year</p>
                  </div>
                </div>
              </div>

              <div
                className="absolute -right-4 top-[34%] animate-float sm:-right-6 lg:-right-10"
                style={{ animationDelay: '1.4s' }}
              >
                <div className="flex items-center gap-2.5 rounded-2xl border border-line/10 bg-surface/80 px-3.5 py-2.5 shadow-soft backdrop-blur-xl">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-400/15 text-amber-500 dark:text-amber-300">
                    <Award className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="leading-tight">
                    <p className="text-xs font-semibold">Second Prize</p>
                    <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">Hackathon</p>
                  </div>
                </div>
              </div>

              <div
                className="absolute -bottom-5 left-1/2 -translate-x-1/2 animate-float sm:left-2 sm:translate-x-0 lg:-left-8"
                style={{ animationDelay: '0.7s' }}
              >
                <div className="flex items-center gap-2 rounded-full border border-line/10 bg-surface/85 px-4 py-2.5 shadow-soft backdrop-blur-xl">
                  <MapPin className="h-3.5 w-3.5 text-accent2" aria-hidden="true" />
                  <span className="whitespace-nowrap text-xs font-medium">Coimbatore, Tamil Nadu</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Keyword ticker */}
      <div className="relative border-y border-line/10 bg-surface/30 py-4 backdrop-blur-sm">
        <div className="mask-fade-x overflow-hidden">
          <div className="flex w-max animate-marquee items-center gap-8 pr-8">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex items-center gap-8" aria-hidden={copy === 1 ? 'true' : undefined}>
                {MARQUEE_ITEMS.map((label) => (
                  <span
                    key={label}
                    className="flex items-center gap-8 whitespace-nowrap font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-muted"
                  >
                    {label}
                    <span className="h-1 w-1 rotate-45 bg-accent" aria-hidden="true" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
