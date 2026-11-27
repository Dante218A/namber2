import React, { useState } from 'react';
import { OBJECT_CATEGORIES } from '../data/studioData';
import { StudioTranslations } from '../i18n/translations';
import { LanguageCode } from '../types/studio';

interface ObjectsSectionProps {
  lang: LanguageCode;
  t: StudioTranslations;
}

export const ObjectsSection: React.FC<ObjectsSectionProps> = ({ lang, t }) => {
  const [selectedCategory, setSelectedCategory] = useState<
    'all' | 'residential' | 'commercial' | 'investment'
  >('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? OBJECT_CATEGORIES
      : OBJECT_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="objects" className="py-16 lg:py-24 bg-[#F8F6F1] border-b border-[#1E1A16]/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="font-mono text-xs tracking-widest uppercase text-[#9E7E52] mb-3">
              {t.objects.kicker}
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#1E1A16] leading-[1.1]">
              {t.objects.title}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#6D6359] leading-relaxed max-w-md">
            {t.objects.subtitle}
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 border ${
              selectedCategory === 'all'
                ? 'bg-[#1E1A16] text-[#F8F6F1] border-[#1E1A16]'
                : 'bg-[#EFECE5]/60 text-[#6D6359] border-[#1E1A16]/12 hover:border-[#9E7E52] hover:text-[#1E1A16]'
            }`}
          >
            {t.objects.allTab}
          </button>
          {OBJECT_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 border ${
                selectedCategory === cat.id
                  ? 'bg-[#1E1A16] text-[#F8F6F1] border-[#1E1A16]'
                  : 'bg-[#EFECE5]/60 text-[#6D6359] border-[#1E1A16]/12 hover:border-[#9E7E52] hover:text-[#1E1A16]'
              }`}
            >
              {cat.index} · {cat.title[lang]}
            </button>
          ))}
        </div>

        {/* Categories List */}
        <div className="space-y-10">
          {visibleCategories.map((cat) => (
            <div
              key={cat.id}
              className="bg-[#EFECE5]/50 border border-[#1E1A16]/12 p-6 sm:p-8"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-6 border-b border-[#1E1A16]/12">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#9E7E52] mb-2">
                    <span>{cat.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{cat.countLabel[lang]}</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#1E1A16]">
                    {cat.title[lang]}
                  </h3>
                </div>
                <p className="text-sm text-[#6D6359] max-w-xl leading-relaxed">
                  {cat.focus[lang]}
                </p>
              </div>

              <div
                className={`grid gap-6 ${
                  cat.items.length === 1
                    ? 'grid-cols-1'
                    : 'sm:grid-cols-2 lg:grid-cols-3'
                }`}
              >
                {cat.items.map((item, idx) => (
                  <div
                    key={item.id}
                    className="p-5 bg-[#F8F6F1] border border-[#1E1A16]/10"
                  >
                    <div className="font-mono text-xs text-[#9E7E52] mb-2">
                      {cat.index}.{idx + 1}
                    </div>
                    <h4 className="font-serif text-xl font-medium text-[#1E1A16] mb-2">
                      {item.title[lang]}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#6D6359] leading-relaxed">
                      {item.description[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
