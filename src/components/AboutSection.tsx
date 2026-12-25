import { HERO_METRICS, PROFILE } from '../data/portfolio';

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-16 md:scroll-mt-12">
      <div className="space-y-4 font-serif-display text-[19px] md:text-[20px] leading-[1.68] text-[#252B32]">
        {PROFILE.aboutParagraphs.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>

      <p className="mt-5 text-[14px] leading-[1.7] text-[#5A626B]">
        <span className="font-medium text-[#10243A]">Career Objective - </span>
        {PROFILE.careerObjective}
      </p>

      {/* Quiet hairline summary strip */}
      <div className="mt-8 pt-6 border-t border-[#DAD9D0] grid grid-cols-2 sm:grid-cols-4 gap-6">
        {HERO_METRICS.map((metric) => (
          <div key={metric.label} className="space-y-0.5">
            <div className="font-serif-display text-[26px] font-semibold text-[#10243A] tabular-nums leading-tight">
              {metric.value}
            </div>
            <div className="text-[12px] font-medium text-[#252B32]">{metric.label}</div>
            <div className="text-[11px] text-[#5A626B] leading-snug">{metric.detail}</div>
          </div>
        ))}
      </div>

      {/* Three quiet engineering principles */}
      <div className="mt-8 pt-6 border-t border-[#DAD9D0] grid grid-cols-1 sm:grid-cols-3 gap-6">
        {PROFILE.philosophy.map((item) => (
          <div key={item.index} className="space-y-1.5">
            <p className="font-mono text-[11px] text-[#8F7146] tabular-nums">
              {item.index}.
            </p>
            <h3 className="font-serif-display text-[18px] font-semibold text-[#10243A] leading-snug">
              {item.title}
            </h3>
            <p className="text-[13px] leading-[1.6] text-[#5A626B]">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
