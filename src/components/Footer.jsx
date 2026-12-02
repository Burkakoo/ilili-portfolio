import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { PROFILE } from '../data/projects';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-bg-surface transition-colors duration-200">
      <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-10 lg:px-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Link
              to="/"
              className="font-serif text-xl font-semibold tracking-[0.06em] text-text-primary"
            >
              {PROFILE.wordmark}
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-text-secondary">
              {PROFILE.title}. Creating purposeful, climate-responsive architecture and serene interior spaces across Ethiopia.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.08em] text-accent-gold">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-text-secondary transition-colors hover:text-text-primary">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-text-secondary transition-colors hover:text-text-primary">
                  Projects Gallery
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-text-secondary transition-colors hover:text-text-primary">
                  About & CV
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-text-secondary transition-colors hover:text-text-primary">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.08em] text-accent-gold">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-text-secondary">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-accent-gold shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="transition-colors hover:text-text-primary"
                >
                  {PROFILE.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-accent-gold shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${PROFILE.phone.replace(/[^+\d]/g, '')}`}
                  className="transition-colors hover:text-text-primary"
                >
                  {PROFILE.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-accent-gold shrink-0" aria-hidden="true" />
                <span>Arba Minch &amp; Adama, {PROFILE.location}</span>
              </li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-3">
              {PROFILE.socials.map((s) => (
                <a
                  key={s.handle}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-border-subtle px-3 py-1 text-xs font-medium text-text-secondary transition-colors hover:border-accent-gold hover:text-accent-gold"
                >
                  {s.label}: {s.handle}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border-subtle pt-6 text-xs text-text-secondary sm:flex-row sm:items-center">
          <p>© {CURRENT_YEAR} {PROFILE.name}. All rights reserved.</p>
          <p>{PROFILE.degree} · {PROFILE.university}</p>
        </div>
      </div>
    </footer>
  );
}
