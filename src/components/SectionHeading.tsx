import { motion } from 'framer-motion';

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
};

export default function SectionHeading({ eyebrow, title, description, align = 'center' }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`mb-16 ${align === 'center' ? 'text-center mx-auto' : 'text-left'} max-w-2xl`}
    >
      <span className="section-eyebrow mb-4">
        <span className="w-6 h-px bg-accent" />
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-balance leading-tight mt-3">
        {title}
      </h2>
      {description && <p className="mt-4 text-text-muted text-base sm:text-lg leading-relaxed">{description}</p>}
    </motion.div>
  );
}
