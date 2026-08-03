import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { STRENGTHS, EDUCATION, PROFILE } from '../constants/data';

export default function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="container-px mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About Me"
          title="The person behind the code"
          description="A quick look at how I think, where I come from, and what I'm working toward."
        />

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-5"
          >
            <div className="flex items-center gap-2 text-text-muted text-sm">
              <MapPin size={15} className="text-accent" />
              {PROFILE.location}
            </div>
            {PROFILE.bio.map((para, i) => (
              <p key={i} className="text-text-muted leading-relaxed">
                {para}
              </p>
            ))}

            <div className="grid grid-cols-2 gap-3 pt-2">
              {STRENGTHS.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="glass-card p-4 hover:border-primary/40 hover:-translate-y-1"
                >
                  <p className="text-sm font-medium text-text mb-1">{s.title}</p>
                  <p className="text-xs text-text-muted leading-relaxed">{s.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Education timeline */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="glass-card p-6 sm:p-8">
              <div className="flex items-center gap-2 mb-8">
                <GraduationCap size={18} className="text-accent" />
                <h3 className="font-display text-lg font-medium">Academic Timeline</h3>
              </div>

              <ol className="relative border-l border-white/10 space-y-10 ml-3">
                {EDUCATION.map((ed, i) => (
                  <motion.li
                    key={ed.degree}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.12 }}
                    className="ml-6 relative"
                  >
                    <span className="absolute -left-[31px] top-0 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-primary to-accent ring-4 ring-bg" />
                    <span className="inline-block mb-1.5 px-2.5 py-0.5 rounded-full bg-white/5 text-[11px] font-mono text-accent">
                      {ed.period}
                    </span>
                    <h4 className="font-medium text-text">{ed.degree}</h4>
                    <p className="text-sm text-text-muted mt-1">{ed.institution}</p>
                    <p className="text-sm text-primary-light mt-1 font-mono">{ed.detail}</p>
                  </motion.li>
                ))}
              </ol>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
