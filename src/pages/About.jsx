import { Download, Award, Briefcase, GraduationCap, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROFILE, SKILLS, TIMELINE } from '../data/projects';
import Reveal from '../components/Reveal';

export default function About() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-10 md:py-20 lg:px-20">
      {/* Profile Split */}
      <Reveal>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              <div className="overflow-hidden rounded-2xl border border-border-subtle bg-bg-surface shadow-lg aspect-[4/5]">
                <img
                  src={PROFILE.portraits.studio}
                  alt={PROFILE.name}
                  width={640}
                  height={640}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="mt-4 flex items-center gap-4 rounded-xl border border-border-subtle bg-bg-surface p-3.5">
                <img
                  src={PROFILE.portraits.evening}
                  alt={`${PROFILE.name} — Field Portrait`}
                  width={640}
                  height={640}
                  loading="lazy"
                  decoding="async"
                  className="h-14 w-14 rounded-lg object-cover shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-text-primary">{PROFILE.name}</p>
                  <p className="truncate text-xs text-text-secondary">
                    {PROFILE.degree} · {PROFILE.graduationDate}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="text-xs font-medium uppercase tracking-[0.08em] text-accent-gold">
              Architect &amp; Interior Designer
            </span>
            <h1 className="mt-2 font-serif text-[38px] md:text-[52px] font-semibold leading-[1.1] text-text-primary">
              About {PROFILE.name}
            </h1>
            <p className="mt-5 text-[15px] md:text-base leading-[1.65] text-text-secondary">
              Graduating in {PROFILE.graduationDate} with a{' '}
              <strong className="font-semibold text-text-primary">{PROFILE.degree}</strong> from{' '}
              {PROFILE.university}, I approach architecture and interior design as an ongoing
              dialogue between human ergonomics, local craft, and environmental performance.
            </p>
            <p className="mt-4 text-[15px] md:text-base leading-[1.65] text-text-secondary">
              From long-span civic landmarks inspired by Dorze structural shells in Arba Minch to
              intimate, warm-lit hospitality and salon interiors in Adama, my design workflow pairs
              rigorous AutoCAD and Revit documentation with evocative SketchUp and Lumion visual
              storytelling.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={PROFILE.cvUrl}
                download="Ilili_Tajudin_Portfolio.pdf"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-accent-gold px-6 py-3 text-sm font-semibold text-white dark:text-[#121212] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-gold-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Portfolio PDF</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-border-subtle px-6 py-3 text-sm font-medium text-text-primary transition-colors hover:border-accent-gold hover:text-accent-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Education & Internship Timeline */}
      <Reveal>
        <section aria-labelledby="timeline-heading" className="mt-20 border-t border-border-subtle pt-14">
          <span className="text-xs font-medium uppercase tracking-[0.08em] text-accent-gold">
            Academic &amp; Practice Background
          </span>
          <h2
            id="timeline-heading"
            className="mt-1 font-serif text-[28px] md:text-[40px] font-medium leading-[1.2] text-text-primary"
          >
            Education &amp; Experience
          </h2>

          <div className="mt-8 space-y-6 border-l-2 border-border-subtle pl-6 sm:pl-8">
            {TIMELINE.map((item, idx) => {
              const Icon = idx === 0 ? GraduationCap : idx === 1 ? Briefcase : Compass;
              return (
                <div
                  key={item.role}
                  className="relative rounded-xl border border-border-subtle bg-bg-surface p-6 transition-colors hover:border-accent-gold/60"
                >
                  <span
                    className="absolute -left-[35px] sm:-left-[43px] top-6 flex h-7 w-7 items-center justify-center rounded-full border border-accent-gold bg-bg-primary text-accent-gold"
                    aria-hidden="true"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.08em] text-accent-gold">
                    {item.period}
                  </span>
                  <h3 className="mt-1 font-sans text-lg sm:text-xl font-semibold text-text-primary">
                    {item.role}
                  </h3>
                  <p className="text-sm font-medium text-text-secondary">
                    {item.organization} · {item.location}
                  </p>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-text-secondary">
                    {item.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </Reveal>

      {/* 3-Column Software & Core Competencies Cards */}
      <Reveal>
        <section aria-labelledby="skills-heading" className="mt-20 border-t border-border-subtle pt-14">
          <span className="text-xs font-medium uppercase tracking-[0.08em] text-accent-gold">
            Technical Proficiency
          </span>
          <h2
            id="skills-heading"
            className="mt-1 font-serif text-[28px] md:text-[40px] font-medium leading-[1.2] text-text-primary"
          >
            Software &amp; Core Competencies
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SKILLS.map((pillar) => (
              <div
                key={pillar.pillar}
                className="flex flex-col rounded-xl border border-border-subtle bg-bg-surface p-6 sm:p-7"
              >
                <div className="flex items-center gap-2.5 text-accent-gold">
                  <Award className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-sans text-lg font-semibold text-text-primary">
                    {pillar.pillar}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  {pillar.description}
                </p>

                <ul className="mt-6 space-y-3 border-t border-border-subtle pt-5">
                  {pillar.tools.map((tool) => (
                    <li key={tool.name} className="flex items-center justify-between text-sm">
                      <span className="font-medium text-text-primary">{tool.name}</span>
                      <span className="rounded-full bg-bg-surface-alt px-3 py-0.5 text-xs font-medium text-accent-gold">
                        {tool.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </Reveal>
    </div>
  );
}
