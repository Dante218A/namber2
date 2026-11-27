import React, { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { PORTFOLIO_WORKS } from '../data/studioData';
import { StudioTranslations } from '../i18n/translations';
import { LanguageCode, PortfolioWork } from '../types/studio';

interface WorksSectionProps {
  lang: LanguageCode;
  t: StudioTranslations;
  activeWorkId: string | null;
  onOpenWorkModal: (workId: string | null) => void;
}

export const WorksSection: React.FC<WorksSectionProps> = ({
  lang,
  t,
  activeWorkId,
  onOpenWorkModal,
}) => {
  const [filter, setFilter] = useState<'all' | 'residential' | 'commercial' | 'investment'>('all');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeWorkId) {
        onOpenWorkModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeWorkId, onOpenWorkModal]);

  useEffect(() => {
    if (activeWorkId) {
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.left = '0';
      document.body.style.right = '0';
      document.body.style.width = '100%';
      return () => {
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.left = '';
        document.body.style.right = '';
        document.body.style.width = '';
        window.scrollTo({ top: scrollY, behavior: 'instant' as ScrollBehavior });
      };
    }
  }, [activeWorkId]);

  const filteredWorks =
    filter === 'all'
      ? PORTFOLIO_WORKS
      : PORTFOLIO_WORKS.filter((work) => work.category === filter);

  const selectedWork: PortfolioWork | undefined = PORTFOLIO_WORKS.find(
    (w) => w.id === activeWorkId
  );

  const filterButtons: { id: 'all' | 'residential' | 'commercial' | 'investment'; label: string }[] =
    [
      { id: 'all', label: t.works.filters.all },
      { id: 'residential', label: t.works.filters.residential },
      { id: 'commercial', label: t.works.filters.commercial },
      { id: 'investment', label: t.works.filters.investment },
    ];

  return (
    <section id="works" className="py-16 lg:py-24 bg-[#F8F6F1] border-b border-[#1E1A16]/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="font-mono text-xs tracking-widest uppercase text-[#9E7E52] mb-3">
              {t.works.kicker}
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#1E1A16] leading-[1.1]">
              {t.works.title}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#6D6359] leading-relaxed max-w-md">
            {t.works.subtitle}
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {filterButtons.map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setFilter(btn.id)}
              className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 border ${
                filter === btn.id
                  ? 'bg-[#1E1A16] text-[#F8F6F1] border-[#1E1A16]'
                  : 'bg-transparent text-[#6D6359] border-[#1E1A16]/15 hover:border-[#9E7E52] hover:text-[#1E1A16]'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredWorks.map((work, index) => {
            const isHeroSpan = filter === 'all' && index === 0;
            return (
              <article
                key={work.id}
                className={`group bg-[#EFECE5]/50 border border-[#1E1A16]/12 flex flex-col justify-between transition-colors hover:border-[#9E7E52] ${
                  isHeroSpan ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div
                    onClick={() => onOpenWorkModal(work.id)}
                    className={`relative overflow-hidden bg-[#2D2620] cursor-pointer ${
                      isHeroSpan ? 'aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={work.image}
                      alt={work.title[lang]}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="p-6">
                    {/* Unboxed clean typographic metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#6D6359] mb-2">
                      <span className="text-[#9E7E52]">{work.categoryLabel[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{work.area} м²</span>
                      <span aria-hidden="true">·</span>
                      <span>{work.location[lang]}</span>
                    </div>

                    <h3 className="font-serif text-2xl font-medium text-[#1E1A16] mb-3">
                      {work.title[lang]}
                    </h3>

                    <div className="space-y-2 text-xs sm:text-sm text-[#6D6359] leading-relaxed">
                      <p>
                        <span className="text-[#1E1A16] font-medium">{t.works.taskLabel}: </span>
                        {work.task[lang]}
                      </p>
                      <p>
                        <span className="text-[#1E1A16] font-medium">
                          {t.works.solutionLabel}:{' '}
                        </span>
                        {work.solution[lang]}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-[#1E1A16]/10 flex items-center justify-between">
                  <span className="text-xs text-[#6D6359]">{work.style[lang]}</span>
                  <button
                    type="button"
                    onClick={() => onOpenWorkModal(work.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E1A16] hover:text-[#9E7E52] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{t.works.viewCase}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Case Study Lightbox / Detail Modal */}
      {selectedWork && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-8 bg-[#1E1A16]/85 backdrop-blur-sm touch-none"
          role="dialog"
          aria-modal="true"
          onClick={() => onOpenWorkModal(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90dvh] overflow-y-auto overscroll-contain touch-auto bg-[#F8F6F1] text-[#1E1A16] border border-[#1E1A16]/20 shadow-2xl pb-[env(safe-area-inset-bottom)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between px-4 sm:px-6 py-3 bg-[#F8F6F1]/95 backdrop-blur-sm border-b border-[#1E1A16]/12">
              <div className="flex items-center gap-2 text-xs font-mono text-[#6D6359]">
                <span className="text-[#9E7E52]">{selectedWork.categoryLabel[lang]}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{selectedWork.area} м²</span>
                <span aria-hidden="true">·</span>
                <span>{selectedWork.year}</span>
              </div>
              <button
                type="button"
                onClick={() => onOpenWorkModal(null)}
                className="inline-flex items-center gap-1.5 px-3 min-h-[44px] sm:min-h-0 sm:py-1.5 text-xs font-mono border border-[#1E1A16]/20 hover:border-[#9E7E52] transition-colors shrink-0"
              >
                <span>{t.works.closeModal}</span>
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="aspect-[16/9] bg-[#1E1A16]">
              <img
                src={selectedWork.image}
                alt={selectedWork.title[lang]}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-10 space-y-6">
              <div>
                <h3 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E1A16] mb-2">
                  {selectedWork.title[lang]}
                </h3>
                <div className="text-sm text-[#6D6359]">
                  {selectedWork.location[lang]} · {t.works.styleLabel}: {selectedWork.style[lang]}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6 pt-4 border-t border-[#1E1A16]/12">
                <div>
                  <div className="font-mono text-xs uppercase tracking-wider text-[#9E7E52] mb-2">
                    {t.works.taskLabel}
                  </div>
                  <p className="text-sm text-[#1E1A16]/85 leading-relaxed">
                    {selectedWork.task[lang]}
                  </p>
                </div>
                <div>
                  <div className="font-mono text-xs uppercase tracking-wider text-[#9E7E52] mb-2">
                    {t.works.solutionLabel}
                  </div>
                  <p className="text-sm text-[#1E1A16]/85 leading-relaxed">
                    {selectedWork.solution[lang]}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#1E1A16]/12">
                <div className="font-mono text-xs uppercase tracking-wider text-[#9E7E52] mb-2">
                  {t.works.materialsLabel}
                </div>
                <div className="text-sm text-[#1E1A16] flex flex-wrap items-center gap-x-3 gap-y-1">
                  {selectedWork.materials[lang].map((mat, i) => (
                    <React.Fragment key={mat}>
                      <span>{mat}</span>
                      {i < selectedWork.materials[lang].length - 1 && (
                        <span className="text-[#9E7E52]" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
