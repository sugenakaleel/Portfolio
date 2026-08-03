import { PROFILE, SOCIAL_LINKS, NAV_LINKS } from '../constants/data';
import { getIcon } from '../utils/icons';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.06] pt-16 pb-8">
      <div className="container-px mx-auto max-w-6xl">
        <div className="grid sm:grid-cols-3 gap-10 mb-12">
          <div>
            <a href="#home" className="font-display font-semibold text-xl">
              Sugena<span className="text-accent">.</span>
            </a>
            <p className="text-sm text-text-muted mt-3 max-w-xs leading-relaxed">
              AI &amp; Full Stack Developer building thoughtful, production-minded software.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-4">Quick Links</h4>
            <ul className="grid grid-cols-2 gap-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-text-muted hover:text-accent transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-4">Elsewhere</h4>
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((s) => {
                const Icon = getIcon(s.icon);
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-primary/15 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <p>© {year} {PROFILE.name}. All rights reserved.</p>
          <p>Designed &amp; built with React, TypeScript &amp; Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
