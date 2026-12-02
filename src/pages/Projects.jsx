import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROJECTS } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import Reveal from '../components/Reveal';

const FILTERS = [
  { id: 'All', label: 'All', count: PROJECTS.length },
  {
    id: 'Academic',
    label: 'Academic',
    count: PROJECTS.filter((p) => p.filterTags.includes('Academic')).length,
  },
  {
    id: 'Freelance',
    label: 'Freelance',
    count: PROJECTS.filter((p) => p.filterTags.includes('Freelance')).length,
  },
  {
    id: 'Interior Design',
    label: 'Interior Design',
    count: PROJECTS.filter((p) => p.filterTags.includes('Interior Design')).length,
  },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.filterTags.includes(activeFilter));
  }, [activeFilter]);

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-10 md:py-20 lg:px-20">
      <Reveal>
        <div className="max-w-3xl">
          <span className="text-xs font-medium uppercase tracking-[0.08em] text-accent-gold">
            Complete Catalog (01 — 06)
          </span>
          <h1 className="mt-2 font-serif text-[38px] md:text-[52px] font-semibold leading-[1.1] text-text-primary">
            Architectural &amp; Interior Works
          </h1>
          <p className="mt-4 text-[15px] md:text-base leading-[1.6] text-text-secondary">
            A curated body of academic studio research, civic infrastructure, sustainable
            hospitality, and commissioned mixed-use and interior design projects.
          </p>
        </div>
      </Reveal>

      {/* Filter Pills Bar */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="mt-8 flex flex-wrap items-center gap-3 border-b border-border-subtle pb-6"
      >
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              aria-pressed={isActive}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold ${
                isActive
                  ? 'bg-accent-gold text-white dark:text-[#121212] shadow-sm'
                  : 'border border-border-subtle bg-bg-surface text-text-secondary hover:border-accent-gold hover:text-text-primary'
              }`}
            >
              <span>{filter.label}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  isActive
                    ? 'bg-black/15 text-white dark:text-[#121212]'
                    : 'bg-bg-surface-alt text-text-secondary'
                }`}
              >
                {filter.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Responsive 3-Col Desktop / 2-Col Tablet / 1-Col Mobile Grid */}
      <motion.div
        layout
        className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
