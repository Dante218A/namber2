/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CalculatorSection } from './components/CalculatorSection';
import { FooterSection } from './components/FooterSection';
import { Header } from './components/Header';
import { HeroCarousel } from './components/HeroCarousel';
import { ObjectsSection } from './components/ObjectsSection';
import { ProjectExamplesSection } from './components/ProjectExamplesSection';
import { ServicesSection } from './components/ServicesSection';
import { StepsSection } from './components/StepsSection';
import { WorksSection } from './components/WorksSection';
import { TRANSLATIONS } from './i18n/translations';
import { LanguageCode } from './types/studio';

export default function App() {
  const [lang, setLang] = useState<LanguageCode>('uk');
  const [aboutTab, setAboutTab] = useState<'studio' | 'team' | 'workflow' | 'guarantees'>('studio');
  const [activeWorkModalId, setActiveWorkModalId] = useState<string | null>(null);

  // Calculator state
  const [area, setArea] = useState<number>(85);
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([
    'measurements-planning',
    'concept-moodboards',
    '3d-visualization',
    'working-documentation',
  ]);
  const [quantities, setQuantities] = useState<Record<string, number>>({
    'estimates-schedules': 1,
    'logistics-ordering': 25000,
    'site-visits': 8,
    'project-revisions': 6,
    'contractor-consultation': 4,
    'single-consultation': 1,
    'homestaging-decorating': 1,
  });

  const [attachedEstimate, setAttachedEstimate] = useState<string>('');

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleToggleService = (serviceId: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId) ? prev.filter((id) => id !== serviceId) : [...prev, serviceId]
    );
  };

  const handleQuantityChange = (serviceId: string, val: number) => {
    setQuantities((prev) => ({ ...prev, [serviceId]: val }));
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#F8F6F1] text-[#1E1A16]">
      <Header
        lang={lang}
        onChangeLang={setLang}
        t={t}
        onSelectAboutTab={(tab) => setAboutTab(tab)}
      />

      <main>
        <HeroCarousel
          lang={lang}
          t={t}
          onOpenWorkModal={(workId) => setActiveWorkModalId(workId)}
        />

        <AboutSection
          lang={lang}
          t={t}
          activeTab={aboutTab}
          onTabChange={setAboutTab}
        />

        <ServicesSection
          lang={lang}
          t={t}
          selectedServiceIds={selectedServiceIds}
          onToggleService={handleToggleService}
        />

        <WorksSection
          lang={lang}
          t={t}
          activeWorkId={activeWorkModalId}
          onOpenWorkModal={setActiveWorkModalId}
        />

        <ProjectExamplesSection lang={lang} t={t} />

        <ObjectsSection lang={lang} t={t} />

        <StepsSection lang={lang} t={t} />

        <CalculatorSection
          lang={lang}
          t={t}
          area={area}
          onAreaChange={setArea}
          selectedServiceIds={selectedServiceIds}
          onToggleService={handleToggleService}
          onSetServices={setSelectedServiceIds}
          quantities={quantities}
          onQuantityChange={handleQuantityChange}
          onSendEstimate={(summary) => setAttachedEstimate(summary)}
        />
      </main>

      <FooterSection
        t={t}
        attachedEstimate={attachedEstimate}
        onClearEstimate={() => setAttachedEstimate('')}
      />
    </div>
  );
}
