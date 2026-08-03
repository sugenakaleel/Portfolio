import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { CERTIFICATIONS } from '../constants/data';
import { getIcon } from '../utils/icons';

export default function Certifications() {
  return (
    <section id="certifications" className="section-pad relative">
      <div className="container-px mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications"
          description="Learning validated outside the classroom — workshops, cloud foundations, and applied data skills."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert, i) => {
            const Icon = getIcon(cert.badge);
            return (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6, rotate: i % 2 === 0 ? -0.5 : 0.5 }}
                className="glass-card p-7 relative overflow-hidden group hover:border-accent/40 hover:shadow-glow-cyan"
              >
                <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-accent/10 blur-2xl group-hover:bg-accent/20 transition-colors" />

                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 shadow-card group-hover:scale-110 transition-transform duration-300">
                    <Icon size={24} className="text-white" />
                  </div>

                  <span className="inline-block mb-2 px-2.5 py-0.5 rounded-full bg-white/5 text-[10px] font-mono uppercase tracking-wider text-text-muted">
                    {cert.type}
                  </span>

                  <h3 className="font-display font-medium text-lg leading-snug mb-2">{cert.title}</h3>
                  <p className="text-sm text-text-muted">
                    {cert.issuer}
                    {cert.year ? ` · ${cert.year}` : ''}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
