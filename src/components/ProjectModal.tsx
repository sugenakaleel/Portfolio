import { AnimatePresence, motion } from 'framer-motion';
import { X, Github, ExternalLink, CheckCircle2, AlertTriangle } from 'lucide-react';
import { useEffect } from 'react';
import type { Project } from '../constants/data';
import { getIcon } from '../utils/icons';

type Props = {
  project: Project | null;
  onClose: () => void;
};

export default function ProjectModal({ project, onClose }: Props) {
  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-bg/90 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto scrollbar-thin glass rounded-3xl shadow-card"
          >
            <div className={`h-32 sm:h-40 w-full bg-gradient-to-br ${project.image.gradient} relative flex items-center justify-center`}>
              <div className="absolute inset-0 bg-bg/20" />
              {(() => {
                const Icon = getIcon(project.image.icon);
                return <Icon size={52} className="text-white/90 relative z-10" />;
              })()}
              <button
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/30 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/50 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <h3 className="font-display text-2xl font-semibold mb-2">{project.title}</h3>
              <p className="text-text-muted text-sm mb-6">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-accent"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 gap-8 mb-8">
                <div>
                  <h4 className="flex items-center gap-2 text-sm font-medium text-success mb-3">
                    <CheckCircle2 size={15} /> Key Features
                  </h4>
                  <ul className="space-y-2">
                    {project.features.map((f) => (
                      <li key={f} className="text-xs text-text-muted leading-relaxed flex gap-2">
                        <span className="text-primary mt-1">▹</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="flex items-center gap-2 text-sm font-medium text-secondary-light mb-3">
                    <AlertTriangle size={15} /> Challenges Solved
                  </h4>
                  <ul className="space-y-2">
                    {project.challenges.map((c) => (
                      <li key={c} className="text-xs text-text-muted leading-relaxed flex gap-2">
                        <span className="text-secondary mt-1">▹</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-secondary !py-2.5 !px-5 text-xs">
                  <Github size={14} /> View Code
                </a>
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn-primary !py-2.5 !px-5 text-xs">
                    <ExternalLink size={14} /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
