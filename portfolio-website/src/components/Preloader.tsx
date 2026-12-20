import { motion } from 'framer-motion';
import { profile } from '../data/profile';

/** Short branded loading screen. Fades away without blocking the page. */
export function Preloader() {
  return (
    <motion.div
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-bg"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(8px)' }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="relative flex h-28 w-28 items-center justify-center">
        <motion.span
          className="absolute inset-0 rounded-[2rem] border border-accent/30"
          animate={{ rotate: 360 }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
          style={{ borderTopColor: 'rgb(var(--accent-2))' }}
        />
        <motion.span
          className="absolute inset-3 rounded-[1.5rem] border border-accent2/20"
          animate={{ rotate: -360 }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
          style={{ borderBottomColor: 'rgb(var(--accent))' }}
        />
        <span className="font-display text-2xl font-bold tracking-tight text-gradient-accent">
          {profile.monogram}
        </span>
      </div>

      <p className="mt-7 font-mono text-[11px] uppercase tracking-[0.32em] text-muted">
        {profile.domain}
      </p>

      <div className="mt-5 h-px w-44 overflow-hidden rounded-full bg-line/10">
        <motion.div
          className="h-full w-full origin-left bg-gradient-to-r from-accent to-accent2"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
        />
      </div>
    </motion.div>
  );
}
