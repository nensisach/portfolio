import { ArrowUpRight } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-16 md:scroll-mt-12">
      <h2 className="font-serif-display text-[22px] font-semibold tracking-tight text-[#10243A] pb-3 border-b border-[#DAD9D0]">
        Experience
      </h2>

      <div className="mt-7 space-y-8">
        {EXPERIENCES.map((exp) => (
          <article
            key={exp.id}
            className="grid grid-cols-1 sm:grid-cols-4 gap-x-5 gap-y-1.5 items-start"
          >
            <div className="sm:col-span-1 text-[12px] text-[#5A626B] sm:pt-1 tabular-nums">
              <div className="font-medium text-[#8F7146]">{exp.duration}</div>
              <div className="mt-0.5 text-[11.5px]">{exp.type}</div>
              {exp.location && (
                <div className="mt-0.5 text-[11px] text-[#777F87]">{exp.location}</div>
              )}
            </div>

            <div className="sm:col-span-3 space-y-2">
              <h3 className="font-serif-display text-[20px] font-semibold text-[#10243A] leading-snug">
                {exp.role}{' '}
                <span className="font-normal text-[#5A626B]">- {exp.organization}</span>
              </h3>
              <ul className="space-y-1.5 text-[14px] leading-[1.65] text-[#252B32]">
                {exp.responsibilities.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 w-1.5 h-[1.5px] bg-[#9C7E52] shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 pt-0.5">
                <p className="font-mono text-[11px] text-[#5A626B]">
                  {exp.focusAreas.join(' · ')}
                </p>
                {exp.link && (
                  <a
                    href={exp.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-[#10243A] hover:text-[#8F7146] transition-colors whitespace-nowrap"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                    <span>{exp.linkLabel || 'Visit Link'}</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
