import { EDUCATION } from '../data/portfolio';

export function EducationSection() {
  return (
    <section id="education" className="scroll-mt-16 md:scroll-mt-12">
      <h2 className="font-serif-display text-[22px] font-semibold tracking-tight text-[#10243A] pb-3 border-b border-[#DAD9D0]">
        Education
      </h2>

      <div className="mt-7 space-y-7">
        {EDUCATION.map((entry) => (
          <article
            key={entry.id}
            className="grid grid-cols-1 sm:grid-cols-4 gap-x-5 gap-y-1.5 items-start"
          >
            <div className="sm:col-span-1 text-[12px] text-[#5A626B] sm:pt-1 tabular-nums">
              <div className="font-medium text-[#8F7146]">{entry.period}</div>
              <div className="mt-0.5 font-mono text-[11.5px] text-[#10243A]">
                {entry.scoreLabel}: {entry.scoreValue}
              </div>
            </div>

            <div className="sm:col-span-3 space-y-1.5">
              <h3 className="font-serif-display text-[20px] font-semibold text-[#10243A] leading-snug">
                {entry.institution}
              </h3>
              <p className="text-[14px] font-medium text-[#252B32]">
                {entry.degree} · <span className="font-normal text-[#5A626B]">{entry.specialization}</span>
              </p>
              <ul className="pt-1 space-y-1 text-[13.5px] leading-[1.6] text-[#5A626B]">
                {entry.highlights.map((highlight, idx) => (
                  <li key={idx}>{highlight}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
