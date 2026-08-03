import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { PROFILE, SOCIAL_LINKS } from '../constants/data';
import { getIcon } from '../utils/icons';

type Status = 'idle' | 'sending' | 'success' | 'error';

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const initialState: FormState = { name: '', email: '', subject: '', message: '' };

// To send mail without opening the visitor's own email client, sign up at
// emailjs.com and fill these three in — the form will then send silently
// in the background. Until you do, it falls back to opening a pre-filled
// email in the visitor's mail app, so it always works either way.
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';

const EMAILJS_CONFIGURED =
  EMAILJS_SERVICE_ID !== 'YOUR_SERVICE_ID' &&
  EMAILJS_TEMPLATE_ID !== 'YOUR_TEMPLATE_ID' &&
  EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY';

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<Status>('idle');

  function validate(values: FormState) {
    const next: Partial<FormState> = {};
    if (!values.name.trim()) next.name = 'Please enter your name.';
    if (!values.email.trim()) {
      next.email = 'Please enter your email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      next.email = 'Enter a valid email address.';
    }
    if (!values.subject.trim()) next.subject = 'Please add a subject.';
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = 'Message should be at least 10 characters.';
    }
    return next;
  }

  function openMailtoFallback() {
    const body = `${form.message}\n\n— ${form.name} (${form.email})`;
    const url = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      form.subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = url;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus('sending');

    if (!EMAILJS_CONFIGURED) {
      // No EmailJS credentials set yet — open the visitor's email client
      // pre-filled instead of silently failing.
      openMailtoFallback();
      setStatus('success');
      setForm(initialState);
      setTimeout(() => setStatus('idle'), 5000);
      return;
    }

    try {
      // Lazy-load so the bundle stays lean until someone actually submits.
      const emailjs = (await import('@emailjs/browser')).default;
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message,
          to_email: PROFILE.email,
        },
        EMAILJS_PUBLIC_KEY
      );
      setStatus('success');
      setForm(initialState);
      setTimeout(() => setStatus('idle'), 4000);
    } catch (err) {
      console.error('EmailJS send failed, falling back to mailto:', err);
      openMailtoFallback();
      setStatus('success');
      setForm(initialState);
      setTimeout(() => setStatus('idle'), 5000);
    }
  }

  return (
    <section id="contact" className="section-pad relative">
      <div className="container-px mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's build something together"
          description="Have a role, a project, or just want to talk shop? My inbox is open."
        />

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact info / socials */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-4"
          >
            <div className="glass-card p-6 sm:p-7">
              <h3 className="font-display text-lg font-medium mb-1">Direct contact</h3>
              <p className="text-sm text-text-muted mb-6">Usually respond within a day or two.</p>

              <div className="space-y-4">
                {SOCIAL_LINKS.map((s) => {
                  const Icon = getIcon(s.icon);
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target={s.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 group"
                    >
                      <span className="w-10 h-10 rounded-xl glass flex items-center justify-center group-hover:bg-primary/15 group-hover:border-primary/40 transition-colors shrink-0">
                        <Icon size={16} className="text-accent" />
                      </span>
                      <span className="text-sm text-text-muted group-hover:text-text transition-colors break-all">
                        {s.label === 'Email'
                          ? PROFILE.email
                          : s.label === 'Phone'
                          ? PROFILE.phone
                          : s.href.replace('https://', '')}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="glass-card p-6 sm:p-7">
              <p className="text-sm text-text-muted leading-relaxed">
                Based in <span className="text-text">{PROFILE.location}</span>. Open to remote,
                hybrid, and on-site internship or entry-level opportunities.
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-3 glass-card p-6 sm:p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <Field
                label="Name"
                name="name"
                value={form.name}
                error={errors.name}
                onChange={(v) => setForm((f) => ({ ...f, name: v }))}
                placeholder="Jane Doe"
              />
              <Field
                label="Email"
                name="email"
                type="email"
                value={form.email}
                error={errors.email}
                onChange={(v) => setForm((f) => ({ ...f, email: v }))}
                placeholder="jane@company.com"
              />
            </div>

            <Field
              label="Subject"
              name="subject"
              value={form.subject}
              error={errors.subject}
              onChange={(v) => setForm((f) => ({ ...f, subject: v }))}
              placeholder="Internship opportunity at..."
            />

            <div>
              <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-text-muted mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                placeholder="Tell me a bit about the role or project..."
                className={`w-full rounded-xl bg-white/[0.03] border px-4 py-3 text-sm text-text placeholder:text-text-muted/50 outline-none transition-colors resize-none ${
                  errors.message ? 'border-red-500/60' : 'border-white/10 focus:border-primary/60'
                }`}
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.message}
                </p>
              )}
            </div>

            <button type="submit" disabled={status === 'sending'} className="btn-primary w-full sm:w-auto">
              {status === 'sending' ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Sending...
                </>
              ) : (
                <>
                  <Send size={16} /> Send Message
                </>
              )}
            </button>

            <AnimatePresence>
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2 text-sm text-success bg-success/10 border border-success/30 rounded-xl px-4 py-3"
                >
                  <CheckCircle2 size={16} /> Opening your email app with the message ready to send.
                </motion.div>
              )}
              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2 text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3"
                >
                  <AlertCircle size={16} /> Something went wrong. Please email me directly at {PROFILE.email}.
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  error,
  placeholder,
  type = 'text',
}: {
  label: string;
  name: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-xs font-mono uppercase tracking-wider text-text-muted mb-2">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full rounded-xl bg-white/[0.03] border px-4 py-3 text-sm text-text placeholder:text-text-muted/50 outline-none transition-colors ${
          error ? 'border-red-500/60' : 'border-white/10 focus:border-primary/60'
        }`}
      />
      {error && (
        <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
          <AlertCircle size={12} /> {error}
        </p>
      )}
    </div>
  );
}
