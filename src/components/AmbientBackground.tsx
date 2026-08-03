import { useEffect, useRef } from 'react';

/**
 * A single fixed layer that sits behind the whole page:
 * - a faint grid
 * - three slow-moving gradient blobs
 * - a lightweight canvas particle field (no external deps, GPU-cheap)
 */
export default function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const PARTICLE_COUNT = Math.min(70, Math.floor((width * height) / 22000));
    const colors = ['#6366F1', '#8B5CF6', '#06B6D4'];

    type P = { x: number; y: number; r: number; vx: number; vy: number; color: string; alpha: number };
    const particles: P[] = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.6,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: Math.random() * 0.5 + 0.15,
    }));

    let raf = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(render);
    };

    if (!prefersReducedMotion) {
      render();
    } else {
      // Draw a single static frame
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      });
      ctx.globalAlpha = 1;
    }

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-bg" aria-hidden="true">
      {/* grid */}
      <div className="absolute inset-0 bg-grid-pattern bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_60%,transparent_100%)]" />

      {/* blobs */}
      <div className="absolute -top-32 -left-32 w-[36rem] h-[36rem] bg-primary/25 rounded-full blur-[130px] animate-blob" />
      <div className="absolute top-1/3 -right-40 w-[32rem] h-[32rem] bg-secondary/20 rounded-full blur-[130px] animate-blob [animation-delay:4s]" />
      <div className="absolute bottom-0 left-1/4 w-[30rem] h-[30rem] bg-accent/20 rounded-full blur-[130px] animate-blob [animation-delay:8s]" />

      {/* particles */}
      <canvas ref={canvasRef} className="absolute inset-0 opacity-70" />

      {/* vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg" />
    </div>
  );
}
