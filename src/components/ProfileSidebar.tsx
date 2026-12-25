import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Linkedin,
  Mail,
  MapPin,
  Youtube
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SmartMedia } from './EngineeringPlates';

export const SECTION_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Technical Focus' },
  { id: 'projects', label: 'Projects' },
  { id: 'publications', label: 'Publications' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Credentials' },
  { id: 'contact', label: 'Contact' }
];

function CompactPortraitPlate() {
  return (
    <div
      className="relative w-full h-full bg-[#10243A] drafting-grid-dark flex flex-col items-center justify-center p-4 select-none"
      aria-hidden="true"
    >
      <div className="absolute inset-2.5 border border-[#B69A70]/35" />
      <svg viewBox="0 0 120 120" className="absolute inset-0 w-full h-full opacity-25">
        <line x1="0" y1="60" x2="120" y2="60" stroke="#B69A70" strokeWidth="0.6" strokeDasharray="3 4" />
        <line x1="60" y1="0" x2="60" y2="120" stroke="#B69A70" strokeWidth="0.6" strokeDasharray="3 4" />
        <circle cx="60" cy="60" r="38" fill="none" stroke="#F8F8F5" strokeWidth="0.6" />
      </svg>
      <span className="relative font-serif-display text-4xl md:text-5xl font-medium tracking-wider text-[#F8F8F5]">
        {PROFILE.monogram}
      </span>
      <span className="relative mt-1.5 font-mono text-[9.5px] tracking-[0.14em] text-[#B69A70]">
        CIVIL ENG.
      </span>
    </div>
  );
}

export function ProfileSidebar() {
  const [activeId, setActiveId] = useState<string>('about');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -62% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    SECTION_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <>
      {/* Mobile sticky section bar */}
      <nav
        aria-label="Sections"
        className="md:hidden sticky top-0 z-30 -mx-6 px-6 mb-7 bg-[#F8F8F5]/95 backdrop-blur-sm border-b border-[#DAD9D0]"
      >
        <ul className="flex items-center gap-5 overflow-x-auto py-3 text-[12px] font-medium whitespace-nowrap">
          {SECTION_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id} className="shrink-0">
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`pb-0.5 transition-colors ${
                    isActive
                      ? 'text-[#10243A] border-b border-[#10243A]'
                      : 'text-[#5A626B] hover:text-[#10243A]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Desktop sticky left sidebar */}
      <aside className="md:col-span-4 mb-10 md:mb-0">
        <div className="md:sticky md:top-12 space-y-6">
          {/* Portrait + Identity (side-by-side on mobile, stacked on desktop) */}
          <div className="flex flex-row-reverse md:flex-col gap-5 md:gap-0 md:space-y-6 items-start">
            <div className="w-[34%] sm:w-[28%] md:w-[68%] shrink-0">
              <div className="aspect-[3/4] w-full overflow-hidden rounded-xl border border-[#10243A]/12 bg-[#0D8A82]">
                <SmartMedia
                  src={PROFILE.portraitUrl}
                  alt={`Portrait of ${PROFILE.fullName}, Civil Engineer`}
                  fallback={<CompactPortraitPlate />}
                  className="object-[52%_38%]"
                />
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <h1 className="font-serif-display text-[32px] md:text-[36px] font-medium tracking-tight text-[#10243A] leading-[1.1]">
                {PROFILE.fullName}
              </h1>
              <p className="mt-2.5 font-serif-display text-[17.5px] leading-[1.45] text-[#252B32]">
                {PROFILE.heroHeadline}
              </p>
              <p className="mt-2.5 text-[12px] leading-[1.6] text-[#5A626B]">
                {PROFILE.designation} · PSP Projects Limited
                <br />
                BTech Civil Engineering, Nirma University
              </p>

              {/* Minimal CV Link */}
              <div className="mt-4 flex items-center gap-5">
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="group inline-flex items-center gap-1.5 text-[12px] font-medium text-[#10243A] hover:text-[#8F7146] transition-colors whitespace-nowrap"
                >
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  <span className="tracking-wide">CV (PDF)</span>
                </a>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-1.5 text-[12px] font-medium text-[#5A626B] hover:text-[#10243A] transition-colors whitespace-nowrap"
                >
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  <span>Contact</span>
                </a>
              </div>
            </div>
          </div>

          {/* Direct contact & profile links */}
          <div className="flex flex-col items-start gap-2 pt-1 text-[13px] text-[#5A626B]">
            <div className="inline-flex items-center gap-2 max-w-full">
              <Mail className="w-3.5 h-3.5 text-[#8F7146] shrink-0" />
              <a
                href={`mailto:${PROFILE.email}`}
                className="hover:text-[#10243A] transition-colors truncate"
              >
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="text-[#777F87] hover:text-[#10243A] transition-colors shrink-0"
              >
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-[#10243A]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#8F7146] shrink-0" />
              <span>{PROFILE.location}</span>
            </span>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-[#10243A] transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5 text-[#8F7146] shrink-0" />
              <span>{PROFILE.linkedinLabel}</span>
            </a>
            <a
              href={PROFILE.orcidUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-[#10243A] transition-colors tabular-nums"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#8F7146] shrink-0" />
              <span>ORCID: {PROFILE.orcidLabel}</span>
            </a>
            <a
              href={PROFILE.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-[#10243A] transition-colors"
            >
              <Youtube className="w-3.5 h-3.5 text-[#8F7146] shrink-0" />
              <span>{PROFILE.youtubeLabel}</span>
            </a>
          </div>

          {/* Desktop vertical section navigation with indicator line */}
          <nav aria-label="Sections" className="hidden md:block pt-2">
            <ul className="space-y-2 text-[12px] tracking-wide">
              {SECTION_LINKS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? 'location' : undefined}
                      className={`group flex items-center gap-2.5 transition-colors duration-150 ${
                        isActive
                          ? 'text-[#10243A] font-medium'
                          : 'text-[#5A626B] hover:text-[#10243A]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-px transition-all duration-200 ${
                          isActive
                            ? 'w-7 bg-[#10243A]'
                            : 'w-3 bg-[#C8C6BC] group-hover:w-5 group-hover:bg-[#8F7146]'
                        }`}
                      />
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </aside>
    </>
  );
}
