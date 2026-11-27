import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { TEAM_ROLES } from '../data/studioData';
import { StudioTranslations } from '../i18n/translations';
import { LanguageCode } from '../types/studio';
import { HWDLogo } from './HWDLogo';

interface AboutSectionProps {
  lang: LanguageCode;
  t: StudioTranslations;
  activeTab: 'studio' | 'team' | 'workflow' | 'guarantees';
  onTabChange: (tab: 'studio' | 'team' | 'workflow' | 'guarantees') => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  lang,
  t,
  activeTab,
  onTabChange,
}) => {
  const tabs: { id: 'studio' | 'team' | 'workflow' | 'guarantees'; label: string }[] = [
    { id: 'studio', label: t.about.tabs.studio },
    { id: 'team', label: t.about.tabs.team },
    { id: 'workflow', label: t.about.tabs.workflow },
    { id: 'guarantees', label: t.about.tabs.guarantees },
  ];

  return (
    <section id="about" className="py-16 lg:py-24 bg-[#F8F6F1] border-b border-[#1E1A16]/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Section Heading */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-7">
            <div className="font-mono text-xs tracking-widest uppercase text-[#9E7E52] mb-3">
              {t.about.kicker}
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#1E1A16] leading-[1.1]">
              {t.about.title}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#6D6359] leading-relaxed">{t.about.lead}</p>
          </div>
        </div>

        {/* Interactive Subsection Tabs */}
        <div className="flex flex-wrap gap-2 pb-8 border-b border-[#1E1A16]/12">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                className={`px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 border ${
                  active
                    ? 'bg-[#1E1A16] text-[#F8F6F1] border-[#1E1A16]'
                    : 'bg-[#EFECE5]/60 text-[#1E1A16] border-[#1E1A16]/12 hover:border-[#9E7E52]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab 1: Про студію */}
        {activeTab === 'studio' && (
          <div id="about-studio" className="pt-10 grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#1E1A16]">
                {t.about.studioBlock.heading}
              </h3>
              {t.about.studioBlock.paragraphs.map((p, i) => (
                <p key={i} className="text-sm sm:text-base text-[#6D6359] leading-relaxed">
                  {p}
                </p>
              ))}
              <div className="pt-4">
                <HWDLogo variant="seal" className="text-[#1E1A16]" />
              </div>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-3 gap-6">
              {t.about.studioBlock.pillars.map((pillar) => (
                <div
                  key={pillar.index}
                  className="p-6 bg-[#EFECE5]/65 border border-[#1E1A16]/10 flex flex-col justify-between"
                >
                  <div>
                    <div className="font-mono text-xs text-[#9E7E52] mb-4">{pillar.index}</div>
                    <h4 className="font-serif text-xl font-medium text-[#1E1A16] mb-3">
                      {pillar.title}
                    </h4>
                  </div>
                  <p className="text-sm text-[#6D6359] leading-relaxed">{pillar.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Команда */}
        {activeTab === 'team' && (
          <div id="about-team" className="pt-10">
            <div className="max-w-2xl mb-8">
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#1E1A16] mb-2">
                {t.about.teamBlock.heading}
              </h3>
              <p className="text-sm sm:text-base text-[#6D6359]">{t.about.teamBlock.subtitle}</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {TEAM_ROLES.map((member, idx) => (
                <div
                  key={member.id}
                  className="p-6 bg-[#EFECE5]/65 border border-[#1E1A16]/10 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-[#9E7E52] mb-4">
                      <span>0{idx + 1}</span>
                      <span className="tabular-nums">
                        {t.about.teamBlock.experienceLabel}: {member.experience}
                      </span>
                    </div>
                    <h4 className="font-serif text-2xl font-medium text-[#1E1A16] mb-3">
                      {member.role[lang]}
                    </h4>
                    <p className="text-sm text-[#6D6359] leading-relaxed mb-5">
                      {member.focus[lang]}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#1E1A16]/10">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#9E7E52] mb-1">
                      {t.about.teamBlock.deliverablesLabel}
                    </div>
                    <div className="text-xs text-[#1E1A16]/85 leading-relaxed">
                      {member.deliverables[lang]}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Як ми працюємо */}
        {activeTab === 'workflow' && (
          <div id="about-workflow" className="pt-10">
            <div className="max-w-2xl mb-8">
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#1E1A16] mb-2">
                {t.about.workflowBlock.heading}
              </h3>
              <p className="text-sm sm:text-base text-[#6D6359]">
                {t.about.workflowBlock.subtitle}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {t.about.workflowBlock.principles.map((item) => (
                <div
                  key={item.index}
                  className="p-6 sm:p-8 bg-[#EFECE5]/65 border border-[#1E1A16]/10"
                >
                  <div className="font-mono text-xs text-[#9E7E52] mb-3">{item.index}</div>
                  <h4 className="font-serif text-2xl font-medium text-[#1E1A16] mb-2">
                    {item.title}
                  </h4>
                  <p className="text-sm text-[#6D6359] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Гарантії та договір */}
        {activeTab === 'guarantees' && (
          <div id="about-guarantees" className="pt-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div className="max-w-2xl">
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#1E1A16] mb-2">
                  {t.about.guaranteesBlock.heading}
                </h3>
                <p className="text-sm sm:text-base text-[#6D6359]">
                  {t.about.guaranteesBlock.subtitle}
                </p>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#1E1A16] text-[#F8F6F1] text-xs font-mono shrink-0">
                <ShieldCheck className="w-4 h-4 text-[#9E7E52]" />
                <span>HWD Standard Contract</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {t.about.guaranteesBlock.clauses.map((clause) => (
                <div
                  key={clause.index}
                  className="p-6 sm:p-8 bg-[#1E1A16] text-[#F8F6F1] border border-[#1E1A16]"
                >
                  <div className="font-mono text-xs text-[#DFC59F] mb-3">{clause.index}</div>
                  <h4 className="font-serif text-2xl font-medium text-[#F8F6F1] mb-2">
                    {clause.title}
                  </h4>
                  <p className="text-sm text-[#F8F6F1]/75 leading-relaxed">{clause.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
