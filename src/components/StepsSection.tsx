import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PROCESS_STEPS } from '../data/studioData';
import { StudioTranslations } from '../i18n/translations';
import { LanguageCode } from '../types/studio';

interface StepsSectionProps {
  lang: LanguageCode;
  t: StudioTranslations;
}

export const StepsSection: React.FC<StepsSectionProps> = ({ lang, t }) => {
  const [activeStepId, setActiveStepId] = useState(PROCESS_STEPS[0].id);
  const currentStep =
    PROCESS_STEPS.find((s) => s.id === activeStepId) || PROCESS_STEPS[0];

  return (
    <section id="steps" className="py-16 lg:py-24 bg-[#EFECE5]/55 border-b border-[#1E1A16]/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Heading & Guarantee Banner */}
        <div className="mb-10">
          <div className="font-mono text-xs tracking-widest uppercase text-[#9E7E52] mb-3">
            {t.steps.kicker}
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#1E1A16] leading-[1.1] mb-6">
            {t.steps.title}
          </h2>

          <div className="p-5 sm:p-6 bg-[#1E1A16] text-[#F8F6F1] flex items-center gap-4">
            <CheckCircle2 className="w-5 h-5 text-[#DFC59F] shrink-0" />
            <p className="text-sm sm:text-base font-medium leading-snug">
              {t.steps.guaranteeBanner}
            </p>
          </div>
        </div>

        {/* Summary Timeline Bar (Interactive Stage Switcher) */}
        <div className="mb-8">
          <div className="font-mono text-xs uppercase tracking-wider text-[#6D6359] mb-3">
            {t.steps.timelineTitle}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 border border-[#1E1A16]/15 bg-[#F8F6F1]">
            {PROCESS_STEPS.map((step, idx) => {
              const isSelected = step.id === currentStep.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveStepId(step.id)}
                  className={`text-left p-5 transition-colors flex flex-col justify-between ${
                    idx < 4 ? 'border-b lg:border-b-0 lg:border-r border-[#1E1A16]/12' : ''
                  } ${
                    isSelected
                      ? 'bg-[#1E1A16] text-[#F8F6F1]'
                      : 'hover:bg-[#EFECE5]/70 text-[#1E1A16]'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono mb-3">
                    <span className={isSelected ? 'text-[#DFC59F]' : 'text-[#9E7E52]'}>
                      {step.index}
                    </span>
                    <span
                      className={`tabular-nums ${
                        isSelected ? 'text-[#F8F6F1]/80' : 'text-[#6D6359]'
                      }`}
                    >
                      {step.duration[lang]}
                    </span>
                  </div>
                  <div className="font-serif text-xl font-medium">{step.shortTitle[lang]}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detailed Selected Step Card */}
        <div className="bg-[#F8F6F1] border border-[#1E1A16]/12 p-6 sm:p-10 mb-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#1E1A16]/12">
            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#1E1A16]">
              {currentStep.fullTitle[lang]}
            </h3>
            <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm">
              <div>
                <span className="font-mono uppercase text-[#9E7E52] mr-2">
                  {t.steps.durationLabel}:
                </span>
                <span className="font-mono font-medium tabular-nums">
                  {currentStep.duration[lang]}
                </span>
              </div>
              <div>
                <span className="font-mono uppercase text-[#9E7E52] mr-2">
                  {t.steps.resultLabel}:
                </span>
                <span className="font-medium text-[#1E1A16]">
                  {currentStep.deliverable[lang]}
                </span>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {currentStep.substeps.map((sub, idx) => (
              <div
                key={sub.title[lang]}
                className="p-6 bg-[#EFECE5]/55 border border-[#1E1A16]/10"
              >
                <div className="font-mono text-xs text-[#9E7E52] mb-2">
                  {currentStep.index}.{idx + 1}
                </div>
                <h4 className="font-serif text-xl font-medium text-[#1E1A16] mb-2">
                  {sub.title[lang]}
                </h4>
                <p className="text-xs sm:text-sm text-[#6D6359] leading-relaxed">
                  {sub.description[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Summary List (zero horizontal scroll) */}
        <div className="md:hidden space-y-3">
          {PROCESS_STEPS.map((step) => (
            <button
              key={step.id}
              type="button"
              onClick={() => setActiveStepId(step.id)}
              className={`w-full text-left p-4 border transition-colors ${
                step.id === currentStep.id
                  ? 'bg-[#EFECE5] border-[#9E7E52]'
                  : 'bg-[#F8F6F1] border-[#1E1A16]/12'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                <span className="text-[#9E7E52]">{step.index}</span>
                <span className="text-[#6D6359] tabular-nums">{step.duration[lang]}</span>
              </div>
              <div className="font-medium text-sm text-[#1E1A16] mb-1">
                {step.fullTitle[lang]}
              </div>
              <div className="text-xs text-[#6D6359]">{step.deliverable[lang]}</div>
            </button>
          ))}
        </div>

        {/* Desktop 5-Stage Summary Table */}
        <div className="hidden md:block bg-[#F8F6F1] border border-[#1E1A16]/12">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#1E1A16]/12 text-xs font-mono uppercase tracking-wider text-[#6D6359] bg-[#EFECE5]/40">
                <th className="py-3.5 px-5">#</th>
                <th className="py-3.5 px-5">{t.steps.title}</th>
                <th className="py-3.5 px-5">{t.steps.durationLabel}</th>
                <th className="py-3.5 px-5">{t.steps.resultLabel}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E1A16]/10 text-sm">
              {PROCESS_STEPS.map((step) => (
                <tr
                  key={step.id}
                  onClick={() => setActiveStepId(step.id)}
                  className={`cursor-pointer transition-colors ${
                    step.id === currentStep.id ? 'bg-[#EFECE5]/75' : 'hover:bg-[#EFECE5]/35'
                  }`}
                >
                  <td className="py-4 px-5 font-mono text-[#9E7E52] tabular-nums">{step.index}</td>
                  <td className="py-4 px-5 font-medium text-[#1E1A16]">{step.fullTitle[lang]}</td>
                  <td className="py-4 px-5 font-mono text-[#6D6359] tabular-nums whitespace-nowrap">
                    {step.duration[lang]}
                  </td>
                  <td className="py-4 px-5 text-[#6D6359]">{step.deliverable[lang]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
