import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROFILE, PROJECTS, SELECTED_SLUGS } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import Reveal from '../components/Reveal';

export default function Home() {
  const heroProject = PROJECTS.find((p) => p.slug === 'convention-exhibition-center') || PROJECTS[2];
  const selectedWorks = SELECTED_SLUGS.map((slug) =>
    PROJECTS.find((p) => p.slug === slug)
  ).filter(Boolean);

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="mx-auto max-w-[1440px] px-5 pt-6 md:px-10 md:pt-8 lg:px-20">
        <div className="relative flex min-h-[520px] md:min-h-[640px] lg:min-h-[720px] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#1A1A1A] shadow-xl">
          <img
            src={heroProject.heroImage}
            alt="Long-Span Convention & Exhibition Center — Designed by Ilili Tajudin"
            width={1376}
            height={768}
            fetchPriority="high"
            decoding="sync"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/45 to-black/60"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
            <h1 className="font-serif text-[38px] sm:text-[52px] lg:text-[64px] font-semibold leading-[1.1] tracking-tight text-white drop-shadow-sm">
              Designing Purposeful Spaces
            </h1>
            <p className="mt-4 text-base sm:text-lg lg:text-xl font-normal text-white/90">
              {PROFILE.name} — {PROFILE.title}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/projects"
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-accent-gold px-7 py-3.5 text-sm sm:text-base font-semibold text-white dark:text-[#121212] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-gold-hover active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Explore Projects
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Works */}
      <section
        aria-labelledby="selected-works-heading"
        className="mx-auto max-w-[1440px] px-5 pt-16 md:px-10 md:pt-24 lg:px-20"
      >
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-medium uppercase tracking-[0.08em] text-accent-gold">
                Curated Portfolio
              </span>
              <h2
                id="selected-works-heading"
                className="mt-1 font-serif text-[28px] md:text-[40px] font-medium leading-[1.2] text-text-primary"
              >
                Selected Works
              </h2>
            </div>

            <Link
              to="/projects"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-accent-gold transition-colors hover:text-accent-gold-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold rounded-sm"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {selectedWorks.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.08}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Brief About Split (40% / 60%) */}
      <section
        aria-labelledby="about-split-heading"
        className="mx-auto max-w-[1440px] px-5 pt-16 md:px-10 md:pt-24 lg:px-20"
      >
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-10 rounded-2xl border border-border-subtle bg-bg-surface p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
            {/* 40% Portrait */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-border-subtle bg-bg-surface-alt aspect-[4/5] max-w-md mx-auto">
                <img
                  src={PROFILE.portraits.studio}
                  alt={`${PROFILE.name} — ${PROFILE.title}`}
                  width={640}
                  height={640}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            {/* 60% Narrative */}
            <div className="lg:col-span-7">
              <span className="text-xs font-medium uppercase tracking-[0.08em] text-accent-gold">
                About the Architect
              </span>
              <h2
                id="about-split-heading"
                className="mt-2 font-serif text-[28px] md:text-[40px] font-medium leading-[1.2] text-text-primary"
              >
                Rooted in Context, Crafted with Precision
              </h2>
              <p className="mt-5 text-[15px] md:text-base leading-[1.6] text-text-secondary">
                I am <strong className="font-semibold text-text-primary">{PROFILE.name}</strong>, an
                architectural and interior designer graduating with a{' '}
                {PROFILE.degree} from {PROFILE.university} ({PROFILE.graduationDate}). My work bridges
                climate-responsive Ethiopian vernacular strategies—such as compressed earth construction
                and cultural shell forms—with contemporary urban and interior design.
              </p>
              <p className="mt-4 text-[15px] md:text-base leading-[1.6] text-text-secondary">
                Through my architectural internship at{' '}
                <strong className="font-semibold text-text-primary">{PROFILE.internship}</strong> and
                independent freelance commissions, I deliver clear spatial storytelling from initial
                site analysis and BIM modeling through photorealistic visualization and technical CAD
                documentation.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-accent-gold px-6 py-3 text-sm font-semibold text-white dark:text-[#121212] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-gold-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
                >
                  More About Me
                </Link>
                <a
                  href={PROFILE.cvUrl}
                  download="Ilili_Tajudin_Portfolio.pdf"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-border-subtle px-5 py-3 text-sm font-medium text-text-primary transition-colors hover:border-accent-gold hover:text-accent-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
                >
                  Download CV
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Contact CTA Banner */}
      <section className="mx-auto max-w-[1440px] px-5 pt-16 md:px-10 md:pt-24 lg:px-20">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-border-subtle bg-bg-surface-alt p-8 md:flex-row md:items-center md:p-12">
            <div className="max-w-2xl">
              <span className="text-xs font-medium uppercase tracking-[0.08em] text-accent-gold">
                Collaborations &amp; Commissions
              </span>
              <h2 className="mt-2 font-serif text-[28px] md:text-[36px] font-medium leading-[1.2] text-text-primary">
                Have an architectural or interior project in mind?
              </h2>
              <p className="mt-2 text-[15px] md:text-base text-text-secondary">
                Available for studio roles, architectural visualization, and residential or commercial
                interior commissions across Ethiopia and beyond.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg bg-accent-gold px-7 py-3.5 text-sm font-semibold text-white dark:text-[#121212] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-gold-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
