import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Calculator } from 'lucide-react';
import { HERO_SLIDES } from '../data/studioData';
import { StudioTranslations } from '../i18n/translations';
import { LanguageCode } from '../types/studio';

interface HeroCarouselProps {
  lang: LanguageCode;
  t: StudioTranslations;
  onOpenWorkModal: (workId: string) => void;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({ lang, t, onOpenWorkModal }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const scrollToCalculator = () => {
    const el = document.querySelector('#calculator');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="pt-[calc(64px+env(safe-area-inset-top,0px))] sm:pt-[calc(68px+env(safe-area-inset-top,0px))] bg-[#F8F6F1]"
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-8 py-4 sm:py-6 lg:py-10">
        {/* Presentation Carousel Frame */}
        <div className="relative overflow-hidden bg-[#1E1A16] min-h-[460px] sm:min-h-[540px] lg:min-h-[640px] flex items-end">
          {/* Slides (compositor opacity transition) */}
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={slide.id}
              aria-hidden={idx !== activeIndex}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                idx === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title[lang]}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              {/* Measured contrast scrim for 4.5:1+ legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E1A16]/92 via-[#1E1A16]/50 to-[#1E1A16]/20" />
            </div>
          ))}

          {/* Slide Foreground Content */}
          <div className="relative z-20 w-full p-5 sm:p-10 lg:p-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8">
            <div className="max-w-2xl text-[#F8F6F1]">
              <p className="font-mono text-[11px] sm:text-xs tracking-widest uppercase text-[#DFC59F] mb-2.5 sm:mb-3">
                {t.hero.kicker}
              </p>
              <h1 className="font-serif text-[28px] sm:text-5xl lg:text-[54px] font-medium leading-[1.08] tracking-tight mb-3 sm:mb-4">
                {currentSlide.title[lang]}
              </h1>
              <p className="text-sm sm:text-base text-[#F8F6F1]/85 leading-relaxed max-w-xl mb-3">
                {currentSlide.subtitle[lang]}
              </p>
              <div className="text-xs font-mono text-[#DFC59F] mb-6 sm:mb-7">
                {currentSlide.meta[lang]}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={scrollToCalculator}
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 min-h-[44px] py-3 text-sm font-medium bg-[#9E7E52] text-[#F8F6F1] hover:bg-[#826640] transition-colors whitespace-nowrap shrink-0"
                >
                  <Calculator className="w-4 h-4" />
                  <span>{t.hero.ctaPrimary}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenWorkModal(currentSlide.linkedWorkId)}
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 min-h-[44px] py-3 text-sm font-medium border border-[#F8F6F1]/35 text-[#F8F6F1] hover:bg-[#F8F6F1]/10 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{t.hero.ctaSecondary}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Carousel Controls */}
            <div className="flex flex-wrap items-center justify-between lg:justify-end gap-4 sm:gap-5 text-[#F8F6F1]">
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`${s.index} ${s.title[lang]}`}
                    className="py-2 flex items-center"
                  >
                    <span
                      className={`block h-1.5 transition-all duration-200 ${
                        idx === activeIndex
                          ? 'w-10 bg-[#9E7E52]'
                          : 'w-4 bg-[#F8F6F1]/35 hover:bg-[#F8F6F1]/65'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <span className="font-mono text-xs tabular-nums text-[#F8F6F1]/80">
                {currentSlide.index} / 0{HERO_SLIDES.length}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={t.hero.prevSlide}
                  className="w-11 h-11 sm:w-10 sm:h-10 border border-[#F8F6F1]/30 flex items-center justify-center hover:border-[#9E7E52] hover:bg-[#9E7E52] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={t.hero.nextSlide}
                  className="w-11 h-11 sm:w-10 sm:h-10 border border-[#F8F6F1]/30 flex items-center justify-center hover:border-[#9E7E52] hover:bg-[#9E7E52] transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Studio Proof Strip Below Hero */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-x border-b border-[#1E1A16]/12 bg-[#EFECE5]/60">
          {t.hero.metrics.map((m, idx) => (
            <div
              key={m.label}
              className={`p-5 sm:p-6 ${
                idx < 3 ? 'border-b lg:border-b-0 lg:border-r border-[#1E1A16]/12' : ''
              } ${idx % 2 === 0 ? 'border-r lg:border-r border-[#1E1A16]/12' : ''}`}
            >
              <div className="font-serif text-3xl sm:text-4xl font-medium text-[#1E1A16] tabular-nums">
                {m.value}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-[#6D6359] leading-snug">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
