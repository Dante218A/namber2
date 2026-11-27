import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, LayoutGrid, X, ArrowUpRight } from 'lucide-react';
import { LANGUAGES } from '../data/studioData';
import { StudioTranslations } from '../i18n/translations';
import { LanguageCode } from '../types/studio';
import { HWDLogo } from './HWDLogo';

interface HeaderProps {
  lang: LanguageCode;
  onChangeLang: (code: LanguageCode) => void;
  t: StudioTranslations;
  onSelectAboutTab: (tab: 'studio' | 'team' | 'workflow' | 'guarantees') => void;
}

export const Header: React.FC<HeaderProps> = ({ lang, onChangeLang, t, onSelectAboutTab }) => {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [adaptationBanner, setAdaptationBanner] = useState<string | null>(null);

  const aboutRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setAboutOpen(false);
        setLangOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (aboutRef.current && !aboutRef.current.contains(e.target as Node)) {
        setAboutOpen(false);
      }
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    if (drawerOpen) {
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
  }, [drawerOpen]);

  const handleLanguagePick = (code: LanguageCode) => {
    onChangeLang(code);
    setLangOpen(false);
    const info = LANGUAGES.find((l) => l.code === code);
    if (info) {
      setAdaptationBanner(info.adaptationNote);
      setTimeout(() => {
        setAdaptationBanner((prev) => (prev === info.adaptationNote ? null : prev));
      }, 4500);
    }
  };

  const navigateTo = (hash: string, aboutTab?: 'studio' | 'team' | 'workflow' | 'guarantees') => {
    if (aboutTab) {
      onSelectAboutTab(aboutTab);
    }
    setAboutOpen(false);
    setDrawerOpen(false);
    const el = document.querySelector(hash);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentLang = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  const primaryLinks = [
    { label: t.nav.services, href: '#services' },
    { label: t.nav.works, href: '#works' },
    { label: t.nav.examples, href: '#examples' },
    { label: t.nav.objects, href: '#objects' },
    { label: t.nav.steps, href: '#steps' },
    { label: t.nav.calculator, href: '#calculator' },
    { label: t.nav.contacts, href: '#contacts' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transform-gpu pt-[env(safe-area-inset-top)] transition-colors duration-200 ${
          scrolled
            ? 'bg-[#1E1A16]/90 backdrop-blur-md text-[#F8F6F1] border-b border-[#F8F6F1]/10 shadow-sm'
            : 'bg-[#F8F6F1]/90 backdrop-blur-md text-[#1E1A16] border-b border-[#1E1A16]/10'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-3 sm:px-8 h-16 sm:h-[68px] flex items-center justify-between gap-2 sm:gap-6">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('#hero');
            }}
            className="min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E7E52] rounded"
          >
            <HWDLogo variant={scrolled ? 'light' : 'header'} />
          </a>

          {/* Zone 2: Primary navigation links (clean single line, hover underline) */}
          <nav className="hidden xl:flex items-center gap-5 text-[13px] font-medium">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('#hero');
              }}
              className="group relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#9E7E52]"
            >
              {t.nav.home}
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#9E7E52] transition-all duration-200 group-hover:w-full" />
            </a>

            {/* About dropdown */}
            <div ref={aboutRef} className="relative">
              <button
                type="button"
                onClick={() => setAboutOpen((prev) => !prev)}
                aria-expanded={aboutOpen}
                className="group relative py-1 inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#9E7E52] focus-visible:outline-none"
              >
                <span>{t.nav.about}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${aboutOpen ? 'rotate-180' : ''}`}
                />
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#9E7E52] transition-all duration-200 group-hover:w-full" />
              </button>

              {aboutOpen && (
                <div
                  className={`absolute left-0 top-full mt-2 w-56 py-2 border shadow-lg transition-opacity ${
                    scrolled
                      ? 'bg-[#25201B] border-[#F8F6F1]/15 text-[#F8F6F1]'
                      : 'bg-[#F8F6F1] border-[#1E1A16]/12 text-[#1E1A16]'
                  }`}
                >
                  {(
                    [
                      { label: t.nav.aboutStudio, tab: 'studio' },
                      { label: t.nav.aboutTeam, tab: 'team' },
                      { label: t.nav.aboutWorkflow, tab: 'workflow' },
                      { label: t.nav.aboutGuarantees, tab: 'guarantees' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.tab}
                      type="button"
                      onClick={() => navigateTo('#about', item.tab)}
                      className="w-full text-left px-4 py-2 text-[13px] hover:bg-[#9E7E52]/15 hover:text-[#9E7E52] transition-colors flex items-center justify-between"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {primaryLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(item.href);
                }}
                className="group relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#9E7E52]"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#9E7E52] transition-all duration-200 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Zone 3: Language Switcher (5 languages) + Full Navigation Drawer Button */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* 5-language switcher */}
            <div ref={langRef} className="relative">
              <button
                type="button"
                onClick={() => setLangOpen((prev) => !prev)}
                aria-expanded={langOpen}
                aria-label={t.nav.languageLabel}
                className={`inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 min-h-[44px] sm:min-h-[40px] text-xs font-mono tracking-wider border transition-colors whitespace-nowrap shrink-0 ${
                  scrolled
                    ? 'border-[#F8F6F1]/20 hover:border-[#9E7E52] text-[#F8F6F1]'
                    : 'border-[#1E1A16]/15 hover:border-[#9E7E52] text-[#1E1A16]'
                }`}
              >
                <Globe className="w-3.5 h-3.5 text-[#9E7E52]" />
                <span>{currentLang.shortLabel}</span>
                <ChevronDown className={`w-3 h-3 transition-transform ${langOpen ? 'rotate-180' : ''}`} />
              </button>

              {langOpen && (
                <div
                  className={`absolute right-0 top-full mt-2 w-56 sm:w-60 py-2 border shadow-xl z-50 ${
                    scrolled
                      ? 'bg-[#25201B] border-[#F8F6F1]/15 text-[#F8F6F1]'
                      : 'bg-[#F8F6F1] border-[#1E1A16]/12 text-[#1E1A16]'
                  }`}
                >
                  <div className="px-4 py-1.5 text-[11px] font-mono uppercase tracking-wider text-[#9E7E52] border-b border-current/10">
                    {t.nav.languageLabel}
                  </div>
                  {LANGUAGES.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => handleLanguagePick(l.code)}
                      className={`w-full text-left px-4 py-2.5 min-h-[44px] sm:min-h-0 sm:py-2 text-[13px] flex items-center justify-between transition-colors ${
                        l.code === lang
                          ? 'bg-[#9E7E52]/15 text-[#9E7E52] font-medium'
                          : 'hover:bg-[#9E7E52]/10'
                      }`}
                    >
                      <span>{l.nativeName}</span>
                      <span className="font-mono text-xs opacity-70">{l.shortLabel}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Off-canvas full site drawer trigger */}
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label={t.nav.fullMenu}
              className="inline-flex items-center justify-center gap-2 px-3 sm:px-4 min-h-[44px] min-w-[44px] sm:min-h-[40px] sm:min-w-[40px] text-xs font-medium tracking-wide bg-[#9E7E52] text-[#F8F6F1] hover:bg-[#826640] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E7E52]"
            >
              <LayoutGrid className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
              <span className="hidden sm:inline">{t.nav.fullMenu}</span>
            </button>
          </div>
        </div>

        {/* Contextual Language Adaptation Hint (appears cleanly after switching language) */}
        {adaptationBanner && (
          <div className="bg-[#2D2620] text-[#F8F6F1] border-t border-[#9E7E52]/30 px-3 sm:px-8 py-2 text-xs flex items-center justify-between max-w-full">
            <div className="max-w-[1440px] mx-auto w-full flex items-center justify-between gap-3">
              <div className="flex items-start sm:items-center gap-2 min-w-0">
                <span className="font-mono text-[#9E7E52] uppercase tracking-wider text-[11px] shrink-0">
                  {currentLang.shortLabel}
                </span>
                <span className="text-[#F8F6F1]/50 shrink-0">·</span>
                <span className="leading-snug">{adaptationBanner}</span>
              </div>
              <button
                type="button"
                onClick={() => setAdaptationBanner(null)}
                className="text-[#F8F6F1]/70 hover:text-[#F8F6F1] p-1 shrink-0"
                aria-label={t.nav.closeMenu}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Full Site Off-Canvas Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#1E1A16]/70 backdrop-blur-sm touch-none transition-opacity"
            onClick={() => setDrawerOpen(false)}
          />

          {/* Drawer panel */}
          <aside className="relative w-full max-w-xl bg-[#1E1A16] text-[#F8F6F1] h-[100dvh] overflow-y-auto overscroll-contain pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] px-5 sm:p-10 flex flex-col justify-between border-l border-[#F8F6F1]/10 shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#F8F6F1]/12">
                <HWDLogo variant="light" />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex items-center gap-2 px-3 min-h-[44px] text-xs font-mono uppercase tracking-wider border border-[#F8F6F1]/20 hover:border-[#9E7E52] text-[#F8F6F1] transition-colors shrink-0"
                >
                  <span>{t.nav.closeMenu}</span>
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Complete Site Architecture Tree */}
              <div className="mt-8 grid sm:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="font-mono text-[11px] tracking-widest uppercase text-[#9E7E52]">
                    01 · {t.nav.about}
                  </div>
                  <ul className="space-y-2.5 text-sm">
                    <li>
                      <button
                        type="button"
                        onClick={() => navigateTo('#hero')}
                        className="hover:text-[#9E7E52] transition-colors flex items-center gap-2"
                      >
                        <span>{t.nav.home}</span>
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => navigateTo('#about', 'studio')}
                        className="hover:text-[#9E7E52] transition-colors"
                      >
                        {t.nav.aboutStudio}
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => navigateTo('#about', 'team')}
                        className="hover:text-[#9E7E52] transition-colors"
                      >
                        {t.nav.aboutTeam}
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => navigateTo('#about', 'workflow')}
                        className="hover:text-[#9E7E52] transition-colors"
                      >
                        {t.nav.aboutWorkflow}
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => navigateTo('#about', 'guarantees')}
                        className="hover:text-[#9E7E52] transition-colors"
                      >
                        {t.nav.aboutGuarantees}
                      </button>
                    </li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <div className="font-mono text-[11px] tracking-widest uppercase text-[#9E7E52]">
                    02 · {t.nav.services} & {t.nav.works}
                  </div>
                  <ul className="space-y-2.5 text-sm">
                    {primaryLinks.map((link) => (
                      <li key={link.href}>
                        <button
                          type="button"
                          onClick={() => navigateTo(link.href)}
                          className="hover:text-[#9E7E52] transition-colors text-left"
                        >
                          {link.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Language selector inside drawer */}
              <div className="mt-10 pt-6 border-t border-[#F8F6F1]/12">
                <div className="font-mono text-[11px] tracking-widest uppercase text-[#9E7E52] mb-3">
                  {t.nav.languageLabel}
                </div>
                <div className="flex flex-wrap gap-2">
                  {LANGUAGES.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => handleLanguagePick(l.code)}
                      className={`px-3 py-1.5 text-xs font-mono border transition-colors ${
                        l.code === lang
                          ? 'bg-[#9E7E52] border-[#9E7E52] text-[#F8F6F1]'
                          : 'border-[#F8F6F1]/20 text-[#F8F6F1]/80 hover:border-[#9E7E52]'
                      }`}
                    >
                      {l.shortLabel} · {l.nativeName}
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-xs text-[#F8F6F1]/65 leading-relaxed">
                  {currentLang.adaptationNote}
                </p>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#F8F6F1]/12 text-xs text-[#F8F6F1]/70 space-y-1.5">
              <div className="text-[#F8F6F1] font-medium">{t.footer.addressValue}</div>
              <div className="font-mono">+380 (48) 795-42-18 · odesa@hugeworld.design</div>
              <div>{t.footer.hoursValue}</div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
