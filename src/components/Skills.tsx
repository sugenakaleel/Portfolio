import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { SKILL_CATEGORIES } from '../constants/data';
import { getIcon } from '../utils/icons';

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative">
      <div className="container-px mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Capabilities"
          title="Skills & Technologies"
          description="A working toolkit built through internships, projects, and self-directed certifications."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_CATEGORIES.map((cat, i) => {
            const Icon = getIcon(cat.icon);
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                whileHover={{ y: -6 }}
                className="glass-card p-6 group hover:border-primary/40 hover:shadow-glow"
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center bg-gradient-to-br ${cat.color} mb-5 shadow-card group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon size={20} className="text-white" />
                </div>
                <h3 className="font-display font-medium text-lg mb-4">{cat.title}</h3>

                <div className="space-y-3.5">
                  {cat.skills.map((skill, si) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="text-text-muted">{skill.name}</span>
                        <span className="font-mono text-text-muted/70">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.15 + si * 0.08, ease: [0.16, 1, 0.3, 1] }}
                          className={`h-full rounded-full bg-gradient-to-r ${cat.color}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
