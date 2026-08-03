import { motion } from 'framer-motion';
import { Download, FileText, Eye } from 'lucide-react';
import { useState } from 'react';
import SectionHeading from './SectionHeading';
import { PROFILE } from '../constants/data';

export default function Resume() {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <section id="resume" className="section-pad relative">
      <div className="container-px mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="One-Pager"
          title="Resume"
          description="Everything above, condensed into a single page — preview it inline or take a copy with you."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="glass-card p-8 sm:p-10 text-center"
        >
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 shadow-glow">
            <FileText size={28} className="text-white" />
          </div>

          <h3 className="font-display text-xl font-medium mb-2">{PROFILE.resumeFileName}</h3>
          <p className="text-sm text-text-muted mb-8 max-w-md mx-auto">
            Includes full details on education, skills, projects, experience and certifications.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href={PROFILE.resumeFile} download className="btn-primary">
              <Download size={16} /> Download PDF
            </a>
            <button onClick={() => setShowPreview((v) => !v)} className="btn-secondary">
              <Eye size={16} /> {showPreview ? 'Hide Preview' : 'Preview Resume'}
            </button>
          </div>

          {showPreview && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 overflow-hidden rounded-2xl border border-white/10"
            >
              <iframe
                src={`${PROFILE.resumeFile}#toolbar=0`}
                title="Resume preview"
                className="w-full h-[70vh] bg-white"
              />
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
