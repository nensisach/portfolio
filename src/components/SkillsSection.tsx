import { CONFIRMED_SOFTWARE, SKILL_DOMAINS } from '../data/portfolio';

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-16 md:scroll-mt-12">
      <h2 className="font-serif-display text-[22px] font-semibold tracking-tight text-[#10243A] pb-3 border-b border-[#DAD9D0]">
        Technical Focus &amp; Confirmed Tools
      </h2>

      {/* Confirmed CV software inline list */}
      <p className="mt-5 text-[14px] leading-[1.75] text-[#252B32]">
        <span className="font-medium text-[#8F7146]">Software on CV: </span>
        {CONFIRMED_SOFTWARE.join(' · ')}
      </p>

      {/* Clean domain list separated by spacing */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
        {SKILL_DOMAINS.map((domain) => (
          <div key={domain.id} className="space-y-1.5">
            <h3 className="font-serif-display text-[18px] font-semibold text-[#10243A] leading-snug">
              {domain.title}
            </h3>
            <p className="text-[13.5px] leading-[1.62] text-[#5A626B]">
              {domain.summary}
            </p>
            <p className="font-mono text-[11px] text-[#8F7146] pt-0.5">
              {domain.tools.join(' · ')}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
