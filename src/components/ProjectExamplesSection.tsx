import React, { useState } from 'react';
import { PROJECT_EXAMPLES } from '../data/studioData';
import { StudioTranslations } from '../i18n/translations';
import { LanguageCode } from '../types/studio';
import { HWDLogo } from './HWDLogo';

interface ProjectExamplesSectionProps {
  lang: LanguageCode;
  t: StudioTranslations;
}

export const ProjectExamplesSection: React.FC<ProjectExamplesSectionProps> = ({ lang, t }) => {
  const [selectedId, setSelectedId] = useState(PROJECT_EXAMPLES[0].id);
  const activeExample =
    PROJECT_EXAMPLES.find((ex) => ex.id === selectedId) || PROJECT_EXAMPLES[0];

  return (
    <section
      id="examples"
      className="py-16 lg:py-24 bg-[#1E1A16] text-[#F8F6F1] border-b border-[#F8F6F1]/10"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Heading */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <div className="font-mono text-xs tracking-widest uppercase text-[#DFC59F] mb-3">
              {t.examples.kicker}
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#F8F6F1] leading-[1.1]">
              {t.examples.title}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#F8F6F1]/75 leading-relaxed">
              {t.examples.subtitle}
            </p>
          </div>
        </div>

        {/* Interactive Deliverable Selector */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Deliverable Tabs */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              {PROJECT_EXAMPLES.map((example) => {
                const isActive = example.id === activeExample.id;
                return (
                  <button
                    key={example.id}
                    type="button"
                    onClick={() => setSelectedId(example.id)}
                    className={`w-full text-left p-6 border transition-colors ${
                      isActive
                        ? 'bg-[#2D2620] border-[#9E7E52]'
                        : 'bg-transparent border-[#F8F6F1]/12 hover:border-[#F8F6F1]/35'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono text-[#DFC59F] mb-2">
                      <span>{example.index}</span>
                      <span>{t.examples.blueprintBadge}</span>
                    </div>
                    <h3 className="font-serif text-2xl font-medium text-[#F8F6F1] mb-1.5">
                      {example.title[lang]}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#F8F6F1]/70 leading-relaxed">
                      {example.subtitle[lang]}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="p-6 border border-[#F8F6F1]/12 bg-[#25201B]">
              <HWDLogo variant="seal" className="text-[#F8F6F1]" />
            </div>
          </div>

          {/* Right Column: Deliverable Sheet + Blueprint Schematic & Photo */}
          <div className="lg:col-span-7 bg-[#F8F6F1] text-[#1E1A16] border border-[#F8F6F1]/15 flex flex-col justify-between">
            <div className="grid md:grid-cols-2 border-b border-[#1E1A16]/12">
              <div className="aspect-[4/3] md:aspect-auto md:h-full bg-[#2D2620] overflow-hidden">
                <img
                  src={activeExample.image}
                  alt={activeExample.title[lang]}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Clean Architectural CAD Schematic Preview */}
              <div className="p-6 bg-[#EFECE5] flex flex-col justify-between border-t md:border-t-0 md:border-l border-[#1E1A16]/12">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#6D6359] mb-3">
                  <span>{t.examples.previewLabel}</span>
                  <span>SHEET {activeExample.index} / A-10{activeExample.index}</span>
                </div>

                {/* Bespoke architectural SVG drawing per deliverable */}
                <div className="border border-[#1E1A16]/25 bg-[#F8F6F1] p-4 aspect-[4/3] flex items-center justify-center">
                  {activeExample.schematicType === 'floorplan' && (
                    <svg viewBox="0 0 260 180" className="w-full h-full text-[#1E1A16]" fill="none">
                      <rect x="14" y="14" width="232" height="152" stroke="currentColor" strokeWidth="1.5" />
                      <line x1="14" y1="90" x2="140" y2="90" stroke="currentColor" strokeWidth="1.2" />
                      <line x1="140" y1="14" x2="140" y2="166" stroke="currentColor" strokeWidth="1.2" />
                      <line x1="140" y1="106" x2="246" y2="106" stroke="currentColor" strokeWidth="1.2" />
                      {/* Furniture blocks */}
                      <rect x="28" y="28" width="70" height="32" stroke="#9E7E52" strokeWidth="1" />
                      <rect x="156" y="28" width="74" height="58" stroke="#9E7E52" strokeWidth="1" />
                      <circle cx="76" cy="130" r="18" stroke="#9E7E52" strokeWidth="1" />
                      {/* Dimension lines */}
                      <line x1="14" y1="6" x2="246" y2="6" stroke="#6D6359" strokeWidth="0.7" />
                      <text x="112" y="176" fill="#6D6359" fontSize="8" fontFamily="monospace">
                        SCALE 1:50 · 240.0 m²
                      </text>
                    </svg>
                  )}

                  {activeExample.schematicType === 'lighting' && (
                    <svg viewBox="0 0 260 180" className="w-full h-full text-[#1E1A16]" fill="none">
                      <rect x="14" y="14" width="232" height="152" stroke="currentColor" strokeWidth="1.2" />
                      <path
                        d="M44 50 C 90 50, 90 120, 145 120"
                        stroke="#9E7E52"
                        strokeWidth="1"
                        strokeDasharray="3 3"
                      />
                      <path
                        d="M145 50 C 190 50, 190 120, 215 120"
                        stroke="#9E7E52"
                        strokeWidth="1"
                        strokeDasharray="3 3"
                      />
                      <circle cx="44" cy="50" r="6" stroke="#9E7E52" strokeWidth="1.2" />
                      <circle cx="145" cy="50" r="6" stroke="#9E7E52" strokeWidth="1.2" />
                      <circle cx="145" cy="120" r="6" stroke="#9E7E52" strokeWidth="1.2" />
                      <circle cx="215" cy="120" r="6" stroke="#9E7E52" strokeWidth="1.2" />
                      <rect x="24" y="138" width="44" height="16" stroke="currentColor" strokeWidth="0.9" />
                      <text x="28" y="149" fill="currentColor" fontSize="7" fontFamily="monospace">
                        2700K LED
                      </text>
                      <text x="132" y="176" fill="#6D6359" fontSize="8" fontFamily="monospace">
                        LIGHTING MATRIX · GRP 01–08
                      </text>
                    </svg>
                  )}

                  {activeExample.schematicType === 'materials' && (
                    <svg viewBox="0 0 260 180" className="w-full h-full text-[#1E1A16]" fill="none">
                      <rect x="20" y="22" width="66" height="86" fill="#E5E0D5" stroke="currentColor" strokeWidth="0.8" />
                      <rect x="97" y="22" width="66" height="86" fill="#544234" stroke="currentColor" strokeWidth="0.8" />
                      <rect x="174" y="22" width="66" height="86" fill="#9E7E52" stroke="currentColor" strokeWidth="0.8" />
                      <text x="20" y="126" fill="currentColor" fontSize="7.5" fontFamily="monospace">
                        TRAVERTINE
                      </text>
                      <text x="97" y="126" fill="currentColor" fontSize="7.5" fontFamily="monospace">
                        SMOKED OAK
                      </text>
                      <text x="174" y="126" fill="currentColor" fontSize="7.5" fontFamily="monospace">
                        BRONZE MATTE
                      </text>
                      <line x1="20" y1="142" x2="240" y2="142" stroke="#1E1A16" strokeWidth="0.7" opacity="0.3" />
                      <text x="20" y="158" fill="#6D6359" fontSize="8" fontFamily="monospace">
                        FF&amp;E SPECIFICATION · 98% RENDER MATCH
                      </text>
                    </svg>
                  )}
                </div>

                <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-[#6D6359]">
                  <span>HUGE WORLD OF DESIGN</span>
                  <span>REV. 02</span>
                </div>
              </div>
            </div>

            {/* Description & Checklist */}
            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#1E1A16] mb-2">
                  {activeExample.title[lang]}
                </h3>
                <p className="text-sm text-[#6D6359] leading-relaxed">
                  {activeExample.description[lang]}
                </p>
              </div>

              <div className="pt-4 border-t border-[#1E1A16]/12">
                <div className="font-mono text-xs uppercase tracking-wider text-[#9E7E52] mb-3">
                  {t.examples.specsTitle}
                </div>
                <div className="grid sm:grid-cols-2 gap-2.5 text-sm text-[#1E1A16]">
                  {activeExample.specs[lang].map((spec, idx) => (
                    <div key={spec} className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs text-[#9E7E52]">0{idx + 1}</span>
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
