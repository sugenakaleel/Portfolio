import { useRef, type ReactNode, type MouseEvent } from 'react';
import { motion } from 'framer-motion';

type Props = {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
  as?: 'button' | 'a';
};

/**
 * Wraps a button/anchor with a subtle "magnetic" pull toward the cursor on hover.
 */
export default function MagneticButton({
  children,
  className,
  onClick,
  href,
  target,
  rel,
  download,
  as = 'button',
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    node.style.transform = `translate(${relX * 0.18}px, ${relY * 0.3}px)`;
  };

  const handleMouseLeave = () => {
    const node = ref.current;
    if (!node) return;
    node.style.transform = 'translate(0px, 0px)';
  };

  const Comp = as === 'a' ? motion.a : motion.button;

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="transition-transform duration-200 ease-out inline-block"
    >
      <Comp
        whileTap={{ scale: 0.96 }}
        className={className}
        onClick={onClick}
        href={href}
        target={target}
        rel={rel}
        download={download}
      >
        {children}
      </Comp>
    </div>
  );
}
