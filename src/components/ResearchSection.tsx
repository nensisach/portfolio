import { useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { PUBLICATIONS } from '../data/portfolio';

type ResearchFilter = 'All' | 'Journal Publication' | 'Conference Paper';

export function ResearchSection() {
  const [filter, setFilter] = useState<ResearchFilter>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const items =
    filter === 'All'
      ? PUBLICATIONS
      : PUBLICATIONS.filter((entry) => entry.kind === filter);

  const handleCopyCitation = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section id="publications" className="scroll-mt-16 md:scroll-mt-12">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 pb-3 border-b border-[#DAD9D0]">
        <h2 className="font-serif-display text-[22px] font-semibold tracking-tight text-[#10243A]">
          Publications &amp; Conferences
        </h2>

        <div
          role="tablist"
          aria-label="Filter publications"
          className="flex items-center gap-4 text-[12px]"
        >
          {(['All', 'Journal Publication', 'Conference Paper'] as ResearchFilter[]).map(
            (tab) => {
              const active = filter === tab;
              const label =
                tab === 'Journal Publication'
                  ? 'Journals'
                  : tab === 'Conference Paper'
                  ? 'Conferences'
                  : 'All';
              return (
                <button
                  key={tab}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(tab)}
                  className={`whitespace-nowrap pb-0.5 transition-colors ${
                    active
                      ? 'text-[#10243A] font-medium border-b border-[#10243A]'
                      : 'text-[#5A626B] hover:text-[#10243A]'
                  }`}
                >
                  {label}
                </button>
              );
            }
          )}
        </div>
      </div>

      <div className="mt-7 divide-y divide-[#DAD9D0]/85">
        {items.map((pub) => {
          const hasNumericYear = /\d{4}/.test(pub.year);
          const doiSuffix = pub.doiUrl ? ` ${pub.doiUrl}` : '';
          const citation = hasNumericYear
            ? `Patel, M. (${pub.year}). ${pub.title}. ${pub.venue}${
                pub.location ? `, ${pub.location}` : ''
              }.${doiSuffix}`
            : `Patel, M. ${pub.title}. ${pub.venue}${
                pub.status ? ` (${pub.status})` : ''
              }.${doiSuffix}`;
          const isCopied = copiedId === pub.id;

          return (
            <article key={pub.id} className="py-5 first:pt-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[12px] text-[#5A626B]">
                <span className="font-medium text-[#8F7146]">{pub.kind}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{pub.year}</span>
                {pub.status && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{pub.status}</span>
                  </>
                )}
              </div>

              <h3 className="font-serif-display text-[20px] font-medium text-[#10243A] leading-[1.3]">
                {pub.title}
              </h3>

              <p className="text-[13.5px] italic text-[#5A626B]">
                {pub.venue}
                {pub.location ? ` - ${pub.location}` : ''}
              </p>

              <div className="pt-1 flex items-center gap-5">
                {pub.doiUrl && (
                  <a
                    href={pub.doiUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-[#10243A] hover:text-[#8F7146] transition-colors"
                  >
                    DOI
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => handleCopyCitation(pub.id, citation)}
                  className="inline-flex items-center gap-1 text-[12px] font-medium text-[#5A626B] hover:text-[#10243A] transition-colors"
                >
                  {isCopied ? (
                    <>
                      <Check className="w-3 h-3 text-[#10243A]" />
                      Copied citation
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      Cite
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
