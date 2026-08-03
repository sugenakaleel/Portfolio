import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import ProjectModal from './ProjectModal';
import { PROJECTS, type Project } from '../constants/data';
import { getIcon } from '../utils/icons';

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="projects" className="section-pad relative">
      <div className="container-px mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects"
          description="A mix of full-stack products and applied AI systems — click any card for the full breakdown."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((project, i) => {
            const Icon = getIcon(project.image.icon);
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: (i % 2) * 0.1 }}
                whileHover={{ y: -8 }}
                className={`glass-card overflow-hidden group cursor-pointer hover:border-primary/40 hover:shadow-glow ${
                  project.featured ? 'md:col-span-2' : ''
                }`}
                onClick={() => setActive(project)}
              >
                <div
                  className={`relative h-48 sm:h-56 bg-gradient-to-br ${project.image.gradient} flex items-center justify-center overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-grid-pattern bg-[size:24px_24px] opacity-20" />
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 4 }}
                    transition={{ duration: 0.4 }}
                    className="relative z-10"
                  >
                    <Icon size={56} className="text-white drop-shadow-lg" />
                  </motion.div>
                  {project.featured && (
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/30 backdrop-blur-md text-[10px] font-mono uppercase tracking-wider text-white">
                      Featured
                    </span>
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                </div>

                <div className="p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-medium mb-2">{project.title}</h3>
                    <ArrowUpRight
                      size={18}
                      className="shrink-0 mt-1 text-text-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
                    />
                  </div>
                  <p className="text-sm text-text-muted mb-5 leading-relaxed">{project.tagline}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-white/5 border border-white/10 text-text-muted"
                      >
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-mono text-text-muted">
                        +{project.tech.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-4 text-xs">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-text-muted hover:text-accent transition-colors"
                    >
                      <Github size={14} /> Code
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-text-muted hover:text-accent transition-colors"
                      >
                        <ExternalLink size={14} /> Live Demo
                      </a>
                    )}
                    <span className="ml-auto text-primary-light font-medium group-hover:underline underline-offset-4">
                      Details
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
