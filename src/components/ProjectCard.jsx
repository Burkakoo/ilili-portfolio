import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function ProjectCard({ project }) {
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, []);

  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-bg-surface transition-all duration-300 hover:border-accent-gold/60 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
    >
      {/* 4:3 Top Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-bg-surface-alt">
        {!loaded && (
          <div
            aria-hidden="true"
            className="absolute inset-0 animate-pulse bg-border-subtle/50"
          />
        )}
        <img
          ref={imgRef}
          src={project.cardImage || project.heroImage}
          alt={`${project.title} — ${project.location}`}
          width={800}
          height={446}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={`h-full w-full object-cover transition-[transform,opacity] duration-400 ease-out group-hover:scale-[1.04] ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <span className="absolute left-3.5 top-3.5 rounded-full bg-black/65 px-3 py-1 text-[11px] font-medium tracking-[0.08em] text-white backdrop-blur-xs">
          {project.number}
        </span>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <span className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.08em] text-accent-gold">
          {project.category}
        </span>

        <h3 className="mt-1.5 font-sans text-[18px] sm:text-[22px] font-semibold leading-[1.3] text-text-primary transition-colors group-hover:text-accent-gold">
          {project.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-text-secondary">
          {project.summary}
        </p>

        <div className="mt-auto flex items-center justify-between pt-4 text-xs font-medium text-text-secondary">
          <span>{project.location}</span>
          <span className="inline-flex items-center gap-1 text-accent-gold opacity-80 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100">
            <span>View Case Study</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
