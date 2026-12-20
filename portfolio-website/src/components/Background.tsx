import { useEffect, useRef } from 'react';
import type { Theme } from '../hooks/useTheme';
import { useReducedMotion } from '../hooks/useReducedMotion';

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  tone: number;
};

const PALETTE_DARK = ['167, 139, 250', '96, 165, 250', '56, 189, 248', '226, 218, 255'];
const PALETTE_LIGHT = ['109, 40, 217', '2, 132, 199', '37, 99, 235', '88, 28, 135'];

/**
 * Fixed, decorative background: ambient gradient orbs, a faint grid, moving
 * light and a lightweight particle network drawn on canvas.
 * Never blocks clicks and respects prefers-reduced-motion.
 */
export function Background({ theme }: { theme: Theme }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dark = theme === 'dark';
    const palette = dark ? PALETTE_DARK : PALETTE_LIGHT;
    const dotAlpha = dark ? 0.62 : 0.42;
    const lineAlpha = dark ? 0.17 : 0.12;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let frame = 0;
    let running = true;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 640 ? 26 : width < 1100 ? 46 : 68;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.5 + 0.6,
        tone: Math.floor(Math.random() * palette.length),
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const linkDistance = width < 640 ? 100 : 135;

      // Moving particles + gentle links
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;
      }

      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDistance) {
            const strength = (1 - dist / linkDistance) * lineAlpha;
            ctx.strokeStyle = `rgba(${palette[a.tone]}, ${strength})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${palette[p.tone]}, ${dotAlpha})`;
        ctx.fill();
      }
    };

    const loop = () => {
      if (!running) return;
      draw();
      frame = window.requestAnimationFrame(loop);
    };

    const onResize = () => {
      build();
      if (reduced) draw();
    };

    build();
    if (reduced) {
      draw();
    } else {
      loop();
    }

    window.addEventListener('resize', onResize);

    return () => {
      running = false;
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', onResize);
    };
  }, [theme, reduced]);

  const orbOpacity = theme === 'dark' ? 'opacity-100' : 'opacity-60';

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-bg" aria-hidden="true">
      {/* Ambient gradient orbs */}
      <div className={`absolute inset-0 transition-opacity duration-700 ${orbOpacity}`}>
        <div
          className="ambient-a absolute -right-[12%] -top-[18%] h-[62vmax] w-[62vmax] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgb(var(--accent) / 0.5) 0%, transparent 65%)' }}
        />
        <div
          className="ambient-b absolute -left-[18%] top-[22%] h-[52vmax] w-[52vmax] rounded-full blur-[130px]"
          style={{ background: 'radial-gradient(circle, rgb(var(--accent-2) / 0.34) 0%, transparent 66%)' }}
        />
        <div
          className="ambient-c absolute bottom-[-25%] left-[28%] h-[55vmax] w-[55vmax] rounded-full blur-[140px]"
          style={{ background: 'radial-gradient(circle, rgb(168 85 247 / 0.3) 0%, transparent 68%)' }}
        />
        <div
          className="ambient-beam absolute -top-1/3 left-1/2 h-[130vh] w-[38vw] -translate-x-1/2 blur-[90px]"
          style={{ background: 'linear-gradient(180deg, rgb(var(--accent-2) / 0.14), transparent 70%)' }}
        />
      </div>

      {/* Faint technical grid, faded at the edges */}
      <div
        className="bg-grid absolute inset-0"
        style={{
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 35%, black 20%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 35%, black 20%, transparent 78%)',
        }}
      />

      {/* Particle network */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Soft vignette keeps text readable */}
      <div
        className="absolute inset-0"
        style={{
          background: theme === 'dark'
            ? 'radial-gradient(ellipse at 50% 0%, transparent 35%, rgb(var(--bg) / 0.55) 100%)'
            : 'radial-gradient(ellipse at 50% 0%, transparent 45%, rgb(var(--bg) / 0.6) 100%)',
        }}
      />
    </div>
  );
}
