import React from 'react';
import { Check, Plus, ArrowDownRight } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES } from '../data/studioData';
import { StudioTranslations } from '../i18n/translations';
import { LanguageCode } from '../types/studio';

interface ServicesSectionProps {
  lang: LanguageCode;
  t: StudioTranslations;
  selectedServiceIds: string[];
  onToggleService: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  lang,
  t,
  selectedServiceIds,
  onToggleService,
}) => {
  const scrollToCalculator = () => {
    const el = document.querySelector('#calculator');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-16 lg:py-24 bg-[#EFECE5]/55 border-b border-[#1E1A16]/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="font-mono text-xs tracking-widest uppercase text-[#9E7E52] mb-3">
              {t.services.kicker}
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#1E1A16] leading-[1.1]">
              {t.services.title}
            </h2>
          </div>
          <div className="max-w-md space-y-3">
            <p className="text-sm sm:text-base text-[#6D6359] leading-relaxed">
              {t.services.subtitle}
            </p>
            <button
              type="button"
              onClick={scrollToCalculator}
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#9E7E52] hover:text-[#1E1A16] transition-colors"
            >
              <span>{t.services.goToCalc}</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 4 Service Categories Grid */}
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8">
          {SERVICE_CATEGORIES.map((category) => {
            const items = SERVICES.filter((s) => s.categoryId === category.id);
            return (
              <div
                key={category.id}
                className="min-w-0 bg-[#F8F6F1] border border-[#1E1A16]/12 p-4 sm:p-8 flex flex-col justify-between"
              >
                <div className="min-w-0">
                  {/* Category Header */}
                  <div className="pb-5 mb-5 sm:mb-6 border-b border-[#1E1A16]/12">
                    <div className="font-mono text-xs text-[#9E7E52] mb-1.5">
                      {category.index}.
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#1E1A16] mb-2">
                      {category.title[lang]}
                    </h3>
                    <p className="text-sm text-[#6D6359] leading-relaxed">
                      {category.subtitle[lang]}
                    </p>
                  </div>

                  {/* Category Services List */}
                  <div className="divide-y divide-[#1E1A16]/10">
                    {items.map((item) => {
                      const isAdded = selectedServiceIds.includes(item.id);
                      return (
                        <div
                          key={item.id}
                          className="py-4 sm:py-5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4"
                        >
                          <div className="space-y-1.5 min-w-0 flex-1">
                            <div className="font-medium text-base text-[#1E1A16]">
                              {item.title[lang]}
                            </div>
                            <p className="text-xs sm:text-sm text-[#6D6359] leading-relaxed">
                              {item.description[lang]}
                            </p>
                          </div>

                          <div className="flex flex-wrap sm:flex-col items-center sm:items-end justify-between gap-2.5 w-full sm:w-auto pt-1 sm:pt-0 shrink-0">
                            <div className="font-mono text-sm font-medium text-[#1E1A16] tabular-nums sm:whitespace-nowrap">
                              {item.priceDisplay[lang]}
                            </div>
                            <button
                              type="button"
                              onClick={() => onToggleService(item.id)}
                              className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] sm:min-h-0 sm:py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 border ${
                                isAdded
                                  ? 'bg-[#1E1A16] text-[#F8F6F1] border-[#1E1A16]'
                                  : 'bg-transparent text-[#1E1A16] border-[#1E1A16]/20 hover:border-[#9E7E52] hover:text-[#9E7E52]'
                              }`}
                            >
                              {isAdded ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-[#DFC59F]" />
                                  <span>{t.services.addedToCalc}</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3.5 h-3.5" />
                                  <span>{t.services.addToCalc}</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
