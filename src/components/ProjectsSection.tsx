import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolio';
import { ProjectPlate, SmartMedia } from './EngineeringPlates';

const CATEGORIES = [
  'All',
  'Digital Twins & Risk',
  'Geospatial & Climate',
  'Water & Environment',
  'Transportation'
] as const;

type FilterCategory = (typeof CATEGORIES)[number];

interface ProjectModalProps {
  project: ProjectItem;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  currentIndex: number;
  total: number;
}

function ProjectModal({
  project,
  onClose,
  onNavigate,
  currentIndex,
  total
}: ProjectModalProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNavigate('next');
      if (event.key === 'ArrowLeft') onNavigate('prev');
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, onNavigate]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1929]/75 backdrop-blur-[2px] p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[880px] max-h-[90vh] overflow-y-auto bg-[#F8F8F5] text-[#252B32] border border-[#DAD9D0] rounded-lg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 md:px-8 py-4 bg-[#F8F8F5]/95 backdrop-blur-sm border-b border-[#DAD9D0]">
          <div className="flex items-center gap-2.5 text-[12px] font-mono text-[#5A626B] tabular-nums">
            <span className="text-[#8F7146]">{project.code}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium text-[#10243A] border border-[#DAD9D0] hover:border-[#10243A] rounded transition-colors"
          >
            Close
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="aspect-[16/8] w-full border-b border-[#DAD9D0] bg-white">
          <SmartMedia
            src={project.imageUrl}
            alt={project.title}
            fit={project.imageFit}
            fallback={<ProjectPlate type={project.plateType} />}
          />
        </div>

        <div className="px-6 md:px-8 py-8 space-y-7">
          <div>
            <p className="text-[12.5px] font-medium text-[#8F7146]">{project.period}</p>
            <h3
              id="project-modal-title"
              className="mt-1.5 font-serif-display text-[28px] md:text-[32px] font-medium text-[#10243A] leading-[1.18]"
            >
              {project.title}
            </h3>
            <p className="mt-3.5 text-[15px] leading-[1.7] text-[#252B32]">
              {project.overview}
            </p>
          </div>

          {project.metrics && project.metrics.length > 0 && (
            <div className="py-5 border-y border-[#DAD9D0] grid grid-cols-1 sm:grid-cols-3 gap-6">
              {project.metrics.map((m) => (
                <div key={m.label} className="space-y-0.5">
                  <div className="font-serif-display text-2xl font-semibold text-[#10243A] tabular-nums">
                    {m.value}
                  </div>
                  <div className="text-[12px] font-semibold text-[#252B32]">{m.label}</div>
                  {m.context && <div className="text-[11.5px] text-[#5A626B]">{m.context}</div>}
                </div>
              ))}
            </div>
          )}

          {project.allocations && project.allocations.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-[13px] font-semibold text-[#10243A]">
                Milestone Exposure Concentration
              </h4>
              <div className="space-y-2.5">
                {project.allocations.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <div className="flex items-center justify-between text-[12.5px]">
                      <span className="text-[#252B32]">{item.label}</span>
                      <span className="font-mono text-[#10243A] tabular-nums">{item.percent}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-[#E5E4DC] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#10243A]"
                        style={{ width: `${item.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            <div>
              <h4 className="text-[13px] font-semibold text-[#10243A] pb-1.5 border-b border-[#DAD9D0]">
                Objectives
              </h4>
              <ul className="mt-3 space-y-2 text-[13.5px] leading-[1.6] text-[#5A626B]">
                {project.objectives.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-2 w-1.5 h-[1.5px] bg-[#9C7E52] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[13px] font-semibold text-[#10243A] pb-1.5 border-b border-[#DAD9D0]">
                Methodology
              </h4>
              <ul className="mt-3 space-y-2 text-[13.5px] leading-[1.6] text-[#5A626B]">
                {project.methodology.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-2 w-1.5 h-[1.5px] bg-[#9C7E52] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[13px] font-semibold text-[#10243A] pb-1.5 border-b border-[#DAD9D0]">
                Technical Contributions
              </h4>
              <ul className="mt-3 space-y-2 text-[13.5px] leading-[1.6] text-[#5A626B]">
                {project.contributions.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-2 w-1.5 h-[1.5px] bg-[#9C7E52] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[13px] font-semibold text-[#10243A] pb-1.5 border-b border-[#DAD9D0]">
                Results &amp; Outcomes
              </h4>
              <ul className="mt-3 space-y-2 text-[13.5px] leading-[1.6] text-[#252B32]">
                {project.outcomes.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-2 w-1.5 h-[1.5px] bg-[#10243A] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-4 border-t border-[#DAD9D0]">
            <p className="text-[11.5px] font-medium text-[#8F7146]">Tools &amp; Methods</p>
            <p className="mt-1 font-mono text-[12px] text-[#252B32]">
              {project.tools.join(' · ')}
            </p>
          </div>
        </div>

        <div className="px-6 md:px-8 py-4 bg-[#F0EFEA] border-t border-[#DAD9D0] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('prev')}
            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#10243A] hover:text-[#8F7146] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Previous
          </button>
          <span className="font-mono text-[11.5px] text-[#5A626B] tabular-nums">
            {currentIndex + 1} / {total}
          </span>
          <button
            type="button"
            onClick={() => onNavigate('next')}
            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#10243A] hover:text-[#8F7146] transition-colors"
          >
            Next
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterCategory>('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  const selectedIndex = selectedId
    ? filtered.findIndex((project) => project.id === selectedId)
    : -1;
  const selectedProject = selectedIndex >= 0 ? filtered[selectedIndex] : null;

  const handleNavigate = (direction: 'prev' | 'next') => {
    if (selectedIndex < 0 || filtered.length === 0) return;
    const nextIdx =
      direction === 'next'
        ? (selectedIndex + 1) % filtered.length
        : (selectedIndex - 1 + filtered.length) % filtered.length;
    setSelectedId(filtered[nextIdx].id);
  };

  return (
    <section id="projects" className="scroll-mt-16 md:scroll-mt-12">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 pb-3 border-b border-[#DAD9D0]">
        <h2 className="font-serif-display text-[22px] font-semibold tracking-tight text-[#10243A]">
          Projects
        </h2>
        <div
          role="tablist"
          aria-label="Filter projects"
          className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px]"
        >
          {CATEGORIES.map((category) => {
            const active = filter === category;
            const shortLabel =
              category === 'Digital Twins & Risk'
                ? 'Digital Twins'
                : category === 'Geospatial & Climate'
                ? 'Geospatial'
                : category === 'Water & Environment'
                ? 'Water'
                : category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setFilter(category);
                  setSelectedId(null);
                }}
                className={`whitespace-nowrap pb-0.5 transition-colors ${
                  active
                    ? 'text-[#10243A] font-medium border-b border-[#10243A]'
                    : 'text-[#5A626B] hover:text-[#10243A]'
                }`}
              >
                {shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Single-column serene editorial project stream with figure + caption */}
      <div className="mt-8 space-y-12">
        {filtered.map((project) => (
          <article key={project.id} className="group">
            <div className="flex items-baseline justify-between gap-4 mb-3">
              <h3 className="font-serif-display text-[21px] md:text-[22px] font-semibold text-[#10243A] leading-snug">
                <button
                  type="button"
                  onClick={() => setSelectedId(project.id)}
                  className="text-left hover:text-[#8F7146] transition-colors"
                >
                  {project.title}
                </button>
              </h3>
              <button
                type="button"
                onClick={() => setSelectedId(project.id)}
                className="inline-flex items-center gap-1 text-[12px] font-medium text-[#5A626B] hover:text-[#10243A] transition-colors shrink-0 whitespace-nowrap"
              >
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span>Details</span>
              </button>
            </div>

            <figure className="mb-3.5">
              <button
                type="button"
                onClick={() => setSelectedId(project.id)}
                className="block w-full aspect-[16/9] overflow-hidden rounded-lg border border-[#DAD9D0] hover:border-[#10243A]/40 transition-colors text-left"
                aria-label={`View full details for ${project.title}`}
              >
                <SmartMedia
                  src={project.imageUrl}
                  alt={project.title}
                  fit={project.imageFit}
                  className={
                    project.imageFit === 'contain'
                      ? 'transition-transform duration-300 group-hover:scale-[1.01]'
                      : undefined
                  }
                  fallback={
                    <ProjectPlate
                      type={project.plateType}
                      className="transition-transform duration-300 group-hover:scale-[1.015]"
                    />
                  }
                />
              </button>
              <figcaption className="mt-2 font-serif-display italic text-[14.5px] leading-[1.5] text-[#5A626B]">
                {project.outcomes[0]}
              </figcaption>
            </figure>

            <p className="text-[14.5px] leading-[1.68] text-[#252B32]">
              {project.overview}
            </p>

            {/* Unboxed inline tool & category metadata */}
            <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11.5px] text-[#8F7146]">
              <span>{project.category}</span>
              <span aria-hidden="true" className="text-[#C8C6BC]">·</span>
              <span className="text-[#5A626B]">{project.tools.join(' · ')}</span>
            </div>

            <div className="mt-9 h-px bg-[#DAD9D0]/80" />
          </article>
        ))}
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedId(null)}
          onNavigate={handleNavigate}
          currentIndex={selectedIndex}
          total={filtered.length}
        />
      )}
    </section>
  );
}
