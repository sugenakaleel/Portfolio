import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { ACHIEVEMENTS } from '../constants/data';
import { getIcon } from '../utils/icons';
import { useCountUp } from '../hooks/useCountUp';

function StatCard({ achievement, index }: { achievement: (typeof ACHIEVEMENTS)[number]; index: number }) {
  const Icon = getIcon(achievement.icon);
  const { ref, display } = useCountUp(achievement.stat);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className="glass-card p-6 hover:border-secondary/40"
    >
      <div className="flex items-start justify-between mb-5">
        <div className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center">
          <Icon size={20} className="text-secondary-light" />
        </div>
        <div className="text-right">
          <div className="font-display text-3xl font-semibold gradient-text">{display}</div>
          <div className="text-[10px] font-mono uppercase tracking-wider text-text-muted mt-0.5">
            {achievement.statLabel}
          </div>
        </div>
      </div>
      <h3 className="font-medium text-text mb-2">{achievement.title}</h3>
      <p className="text-sm text-text-muted leading-relaxed">{achievement.description}</p>
    </motion.div>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="section-pad relative">
      <div className="container-px mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Milestones"
          title="Achievements"
          description="A snapshot of what consistent, hands-on learning has added up to so far."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ACHIEVEMENTS.map((a, i) => (
            <StatCard key={a.title} achievement={a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
