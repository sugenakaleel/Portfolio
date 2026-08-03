import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, ChevronDown } from 'lucide-react';
import { PROFILE } from '../constants/data';
import MagneticButton from './MagneticButton';

function useTypingEffect(words: string[], typingSpeed = 65, deletingSpeed = 35, pause = 1600) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [text, setText] = useState('');

  useEffect(() => {
    const current = words[index % words.length];

    if (!deleting && subIndex === current.length) {
      const t = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(t);
    }

    if (deleting && subIndex === 0) {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
      return;
    }

    const t = setTimeout(
      () => {
        setSubIndex((s) => s + (deleting ? -1 : 1));
      },
      deleting ? deletingSpeed : typingSpeed
    );
    return () => clearTimeout(t);
  }, [subIndex, deleting, index, words, typingSpeed, deletingSpeed, pause]);

  useEffect(() => {
    setText(words[index % words.length].slice(0, subIndex));
  }, [subIndex, index, words]);

  return text;
}

const FLOATING_TAGS = ['React', 'Spring Boot', 'Python', 'TensorFlow', 'OpenCV', 'Java'];

export default function Hero() {
  const typed = useTypingEffect(PROFILE.roles);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden"
    >
      <div className="container-px mx-auto max-w-6xl relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full glass text-xs font-mono tracking-wide text-text-muted"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
          </span>
          Open to Internships &amp; New-Grad Roles
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-semibold text-4xl sm:text-6xl md:text-7xl leading-[1.05] text-balance"
        >
          Hi, I&apos;m{' '}
          <span className="gradient-text animate-gradient bg-[length:200%_auto]">
            {PROFILE.firstName} Munavara K
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-6 h-10 flex items-center justify-center"
        >
          <span className="font-mono text-lg sm:text-2xl text-text-muted">
            {typed}
            <span className="inline-block w-[2px] h-6 sm:h-7 bg-accent ml-1 align-middle animate-pulse" />
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-6 max-w-2xl mx-auto text-text-muted text-base sm:text-lg leading-relaxed text-balance"
        >
          {PROFILE.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton as="a" href="#projects" className="btn-primary">
            View Projects <ArrowRight size={16} />
          </MagneticButton>
          <MagneticButton as="a" href={PROFILE.resumeFile} download className="btn-secondary">
            <Download size={16} /> Download Resume
          </MagneticButton>
          <MagneticButton as="a" href="#contact" className="btn-secondary">
            <Mail size={16} /> Contact Me
          </MagneticButton>
        </motion.div>

        {/* floating tech pills */}
        <div className="relative mt-20 hidden md:block h-24">
          {FLOATING_TAGS.map((tag, i) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 + i * 0.08 }}
              className="absolute px-4 py-2 rounded-full glass text-xs font-mono text-text-muted animate-float"
              style={{
                left: `${8 + i * 16}%`,
                top: `${(i % 2) * 40}px`,
                animationDelay: `${i * 0.6}s`,
              }}
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <span className="text-[10px] font-mono uppercase tracking-[0.2em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} />
        </motion.span>
      </motion.a>
    </section>
  );
}
