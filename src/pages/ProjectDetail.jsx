import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import VisualTabs from '../components/VisualTabs';
import Lightbox from '../components/Lightbox';
import Reveal from '../components/Reveal';

export default function ProjectDetail() {
  const { slug } = useParams();
  return <ProjectDetailContent key={slug} slug={slug} />;
}

function ProjectDetailContent({ slug }) {
  const [lightboxState, setLightboxState] = useState(null);

  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : null;
  const nextProject =
    projectIndex >= 0 ? PROJECTS[(projectIndex + 1) % PROJECTS.length] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (!project) {
    return (
      <div className="mx-auto max-w-[1440px] px-5 py-24 text-center md:px-10 lg:px-20">
        <h1 className="font-serif text-3xl font-semibold text-text-primary">
          Project Not Found
        </h1>
        <p className="mt-3 text-text-secondary">
          The requested architectural case study could not be located.
        </p>
        <Link
          to="/projects"
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-accent-gold px-6 py-3 text-sm font-semibold text-white dark:text-[#121212]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-20">
      <div className="mx-auto max-w-[1440px] px-5 pt-6 md:px-10 md:pt-8 lg:px-20">
        {/* Top-left Back Breadcrumb */}
        <Link
          to="/projects"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-accent-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold rounded-sm"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>

        {/* Hero Banner (up to 560px) */}
        <div className="relative mt-3 flex min-h-[340px] sm:min-h-[440px] lg:h-[540px] w-full items-end overflow-hidden rounded-2xl bg-[#1A1A1A] shadow-lg">
          <img
            src={project.heroImage}
            alt={project.title}
            width={1376}
            height={768}
            fetchPriority="high"
            decoding="sync"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/15"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full p-6 sm:p-10 lg:p-12">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1 text-xs font-medium uppercase tracking-[0.08em] text-accent-gold backdrop-blur-xs">
              {project.category} · {project.year}
            </span>
            <h1 className="mt-3 font-serif text-[32px] sm:text-[44px] lg:text-[54px] font-semibold leading-[1.12] text-white">
              {project.number} / {project.title}
            </h1>
            <p className="mt-2 inline-flex items-center gap-1.5 text-sm sm:text-base text-white/90">
              <MapPin className="h-4 w-4 text-accent-gold" aria-hidden="true" />
              <span>{project.location}</span>
            </p>
          </div>
        </div>

        {/* 4-Column Metadata Strip */}
        <div className="mt-6 grid grid-cols-1 divide-y divide-border-subtle rounded-xl border border-border-subtle bg-bg-surface sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          <div className="p-4 sm:p-5">
            <p className="text-xs font-medium uppercase tracking-[0.06em] text-text-secondary">
              Location
            </p>
            <p className="mt-1 text-sm sm:text-base font-semibold text-text-primary">
              {project.location}
            </p>
          </div>
          <div className="p-4 sm:p-5">
            <p className="text-xs font-medium uppercase tracking-[0.06em] text-text-secondary">
              Category
            </p>
            <p className="mt-1 text-sm sm:text-base font-semibold text-text-primary">
              {project.category}
            </p>
          </div>
          <div className="p-4 sm:p-5">
            <p className="text-xs font-medium uppercase tracking-[0.06em] text-text-secondary">
              Typology
            </p>
            <p className="mt-1 text-sm sm:text-base font-semibold text-text-primary">
              {project.typology}
            </p>
          </div>
          <div className="p-4 sm:p-5">
            <p className="text-xs font-medium uppercase tracking-[0.06em] text-text-secondary">
              Software
            </p>
            <p className="mt-1 text-sm sm:text-base font-semibold text-text-primary">
              {project.software}
            </p>
          </div>
        </div>

        {/* Overview & Concept Split */}
        <Reveal>
          <div className="mt-12 grid grid-cols-1 gap-10 border-b border-border-subtle pb-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <h2 className="font-serif text-[26px] md:text-[32px] font-medium leading-[1.2] text-text-primary">
                Project Overview
              </h2>
              <p className="mt-4 text-[15px] md:text-base leading-[1.65] text-text-secondary">
                {project.overview}
              </p>
            </div>

            <div className="lg:col-span-7">
              <h2 className="font-serif text-[26px] md:text-[32px] font-medium leading-[1.2] text-text-primary">
                Design Concept: {project.conceptTitle}
              </h2>
              <p className="mt-4 text-[15px] md:text-base leading-[1.65] text-text-secondary">
                {project.conceptNarrative}
              </p>

              <ul className="mt-6 space-y-2.5">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm sm:text-[15px] text-text-primary">
                    <CheckCircle2
                      className="mt-0.5 h-4.5 w-4.5 shrink-0 text-accent-gold"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Interactive Visual Tabs (Floor Plans, 3D Renders, Elevations & Sections) */}
        <div className="pt-12">
          <VisualTabs
            visuals={project.visuals}
            onOpenLightbox={(payload) => setLightboxState(payload)}
          />
        </div>

        {/* Next Project Footer Bar */}
        {nextProject && (
          <div className="mt-16 border-t border-border-subtle pt-10">
            <Link
              to={`/projects/${nextProject.slug}`}
              className="group flex flex-col items-start justify-between gap-4 rounded-2xl border border-border-subtle bg-bg-surface p-6 sm:flex-row sm:items-center sm:p-8 transition-all duration-200 hover:border-accent-gold hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
            >
              <div>
                <span className="text-xs font-medium uppercase tracking-[0.08em] text-accent-gold">
                  Next Case Study · {nextProject.number}
                </span>
                <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-text-primary group-hover:text-accent-gold transition-colors">
                  {nextProject.title}
                </h3>
                <p className="mt-1 text-sm text-text-secondary">
                  {nextProject.location} — {nextProject.typology}
                </p>
              </div>
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border-subtle text-text-primary transition-all duration-200 group-hover:border-accent-gold group-hover:bg-accent-gold group-hover:text-white dark:group-hover:text-[#121212]">
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </span>
            </Link>
          </div>
        )}
      </div>

      {/* Zoomable Lightbox Modal */}
      <Lightbox state={lightboxState} onClose={() => setLightboxState(null)} />
    </div>
  );
}
