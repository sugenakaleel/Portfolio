import { motion } from 'framer-motion';
import { Briefcase, MapPin } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { EXPERIENCE } from '../constants/data';

export default function Experience() {
  return (
    <section id="experience" className="section-pad relative">
      <div className="container-px mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Career So Far"
          title="Experience"
          description="Hands-on roles that shaped how I build and ship."
        />

        <div className="relative pl-10 sm:pl-14">
          <div className="absolute left-4 sm:left-6 top-2 bottom-2 w-px bg-gradient-to-b from-primary via-secondary to-accent" />

          {EXPERIENCE.map((exp, i) => (
            <motion.div
              key={exp.role + exp.organization}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="relative mb-10 last:mb-0"
            >
              <span className="absolute -left-[38px] sm:-left-[54px] top-1 w-8 h-8 rounded-full glass flex items-center justify-center">
                <Briefcase size={14} className="text-accent" />
              </span>

              <div className="glass-card p-6 sm:p-7 hover:border-primary/40">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-primary/15 text-primary-light text-[11px] font-mono">
                    {exp.type}
                  </span>
                  <span className="text-text-muted text-xs font-mono">{exp.period}</span>
                </div>

                <h3 className="font-display text-xl font-medium">{exp.role}</h3>
                <div className="flex flex-wrap items-center gap-3 mt-1 mb-4 text-sm text-text-muted">
                  <span className="text-accent font-medium">{exp.organization}</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={12} /> {exp.location}
                  </span>
                </div>

                <ul className="space-y-2.5 mb-5">
                  {exp.points.map((pt) => (
                    <li key={pt} className="text-sm text-text-muted leading-relaxed flex gap-2">
                      <span className="text-primary mt-1.5 w-1 h-1 rounded-full bg-primary shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-white/5 border border-white/10 text-text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
