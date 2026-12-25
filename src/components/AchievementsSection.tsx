import { useState } from 'react';
import {
  AWARDS,
  CERTIFICATIONS,
  LEADERSHIP_POLICY,
  RESPONSIBILITIES
} from '../data/portfolio';

type TabKey = 'certifications' | 'leadership' | 'responsibilities' | 'awards';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'certifications', label: 'Certifications' },
  { key: 'leadership', label: 'Leadership & Policy' },
  { key: 'responsibilities', label: 'Positions' },
  { key: 'awards', label: 'Awards' }
];

export function AchievementsSection() {
  const [activeTab, setActiveTab] = useState<TabKey>('certifications');

  return (
    <section id="achievements" className="scroll-mt-16 md:scroll-mt-12">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 pb-3 border-b border-[#DAD9D0]">
        <h2 className="font-serif-display text-[22px] font-semibold tracking-tight text-[#10243A]">
          Credentials &amp; Leadership
        </h2>

        <div
          role="tablist"
          aria-label="Credentials categories"
          className="flex flex-wrap items-center gap-4 text-[12px]"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.key)}
                className={`whitespace-nowrap pb-0.5 transition-colors ${
                  active
                    ? 'text-[#10243A] font-medium border-b border-[#10243A]'
                    : 'text-[#5A626B] hover:text-[#10243A]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-7">
        {activeTab === 'certifications' && (
          <div className="space-y-6">
            {CERTIFICATIONS.map((group) => (
              <div
                key={group.id}
                className="grid grid-cols-1 sm:grid-cols-4 gap-x-5 gap-y-1.5 items-start"
              >
                <div className="sm:col-span-1 text-[12px] text-[#8F7146] sm:pt-0.5">
                  <div className="font-medium leading-snug">{group.issuer}</div>
                  {group.validity && (
                    <div className="mt-1 font-mono text-[10.5px] text-[#5A626B]">
                      {group.validity}
                    </div>
                  )}
                </div>
                <div className="sm:col-span-3">
                  <p className="text-[14px] leading-[1.7] text-[#252B32]">
                    {group.items.join(' · ')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'leadership' && (
          <div className="space-y-6">
            {LEADERSHIP_POLICY.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 sm:grid-cols-4 gap-x-5 gap-y-1 items-start"
              >
                <div className="sm:col-span-1 text-[12px] text-[#5A626B] sm:pt-0.5 tabular-nums">
                  <div className="font-medium text-[#8F7146]">{item.date}</div>
                  <div className="text-[11.5px] mt-0.5">{item.location}</div>
                </div>
                <div className="sm:col-span-3 space-y-1">
                  <h3 className="font-serif-display text-[19px] font-semibold text-[#10243A] leading-snug">
                    {item.role}
                  </h3>
                  <p className="text-[13.5px] text-[#252B32]">{item.event}</p>
                  {item.selectivity && (
                    <p className="text-[12.5px] italic text-[#5A626B]">
                      {item.selectivity}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'responsibilities' && (
          <div className="space-y-6">
            {RESPONSIBILITIES.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 sm:grid-cols-4 gap-x-5 gap-y-1 items-start"
              >
                <div className="sm:col-span-1 font-mono text-[11.5px] text-[#8F7146] sm:pt-1 tabular-nums">
                  {item.period}
                </div>
                <div className="sm:col-span-3 space-y-1">
                  <h3 className="font-serif-display text-[19px] font-semibold text-[#10243A] leading-snug">
                    {item.role}{' '}
                    <span className="font-normal text-[#5A626B]">
                      - {item.organization}
                    </span>
                  </h3>
                  <p className="text-[13.5px] leading-[1.62] text-[#5A626B]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'awards' && (
          <div className="space-y-5">
            {AWARDS.map((award) => (
              <div
                key={award.id}
                className="grid grid-cols-1 sm:grid-cols-4 gap-x-5 gap-y-0.5 items-baseline"
              >
                <div className="sm:col-span-1 font-mono text-[11.5px] text-[#8F7146] tabular-nums">
                  {award.year}
                </div>
                <div className="sm:col-span-3">
                  <h3 className="font-serif-display text-[19px] font-semibold text-[#10243A] leading-snug">
                    {award.title}
                  </h3>
                  <p className="text-[13.5px] text-[#5A626B]">{award.context}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
