import { useEffect, useRef } from 'react';

/**
 * A soft glow that follows the pointer on fine-pointer (desktop) devices.
 * Skips entirely on touch devices and respects reduced-motion.
 */
export default function CursorGlow() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReducedMotion) return;

    const node = ref.current;
    if (!node) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let curX = x;
    let curY = y;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
    };

    const animate = () => {
      curX += (x - curX) * 0.12;
      curY += (y - curY) * 0.12;
      node.style.transform = `translate3d(${curX - 150}px, ${curY - 150}px, 0)`;
      raf = requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', onMove);
    animate();

    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[60] hidden sm:block w-[300px] h-[300px] rounded-full opacity-[0.15] blur-[70px] bg-gradient-to-br from-primary to-accent will-change-transform"
    />
  );
}
