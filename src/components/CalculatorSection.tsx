import React from 'react';
import { Check, Minus, Plus, RotateCcw, ArrowRight } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES } from '../data/studioData';
import { StudioTranslations } from '../i18n/translations';
import { LanguageCode, ServiceItem } from '../types/studio';

interface CalculatorSectionProps {
  lang: LanguageCode;
  t: StudioTranslations;
  area: number;
  onAreaChange: (val: number) => void;
  selectedServiceIds: string[];
  onToggleService: (id: string) => void;
  onSetServices: (ids: string[]) => void;
  quantities: Record<string, number>;
  onQuantityChange: (serviceId: string, val: number) => void;
  onSendEstimate: (summaryText: string) => void;
}

export const CalculatorSection: React.FC<CalculatorSectionProps> = ({
  lang,
  t,
  area,
  onAreaChange,
  selectedServiceIds,
  onToggleService,
  onSetServices,
  quantities,
  onQuantityChange,
  onSendEstimate,
}) => {
  const computeLineCost = (service: ServiceItem): number => {
    const qty = quantities[service.id] ?? service.defaultQuantity ?? 1;
    switch (service.unitType) {
      case 'sqm':
        return service.baseRate * area;
      case 'percent':
        return Math.round((qty * service.baseRate) / 100);
      case 'flat':
      case 'visit':
      case 'hour':
      case 'meeting':
      case 'session':
        return service.baseRate * qty;
      default:
        return 0;
    }
  };

  const selectedServices = SERVICES.filter((s) => selectedServiceIds.includes(s.id));
  const totalCost = selectedServices.reduce((acc, item) => acc + computeLineCost(item), 0);

  // Estimate duration in weeks based on selected categories
  const estimateWeeks = (() => {
    if (selectedServices.length === 0) return 0;
    let weeks = 1;
    if (selectedServiceIds.includes('measurements-planning') || selectedServiceIds.includes('planning-solution')) {
      weeks += 1;
    }
    if (selectedServiceIds.includes('concept-moodboards')) weeks += 1;
    if (selectedServiceIds.includes('3d-visualization')) weeks += area > 180 ? 4 : 3;
    if (selectedServiceIds.includes('working-documentation')) weeks += area > 180 ? 3 : 2;
    return weeks;
  })();

  const applyPreset = (type: 'full' | 'turnkey' | 'planning' | 'clear') => {
    if (type === 'clear') {
      onSetServices([]);
      return;
    }
    if (type === 'full') {
      onSetServices([
        'measurements-planning',
        'concept-moodboards',
        '3d-visualization',
        'working-documentation',
      ]);
      return;
    }
    if (type === 'turnkey') {
      onSetServices([
        'measurements-planning',
        'concept-moodboards',
        '3d-visualization',
        'working-documentation',
        'materials-furniture-selection',
        'estimates-schedules',
        'logistics-ordering',
        'site-visits',
        'contractor-consultation',
      ]);
      return;
    }
    if (type === 'planning') {
      onSetServices(['planning-solution', 'single-consultation']);
    }
  };

  const handleSendToContact = () => {
    const lines = selectedServices.map(
      (s) => `• ${s.title[lang]}: $${computeLineCost(s).toLocaleString()}`
    );
    const summary = `${t.calculator.areaLabel}: ${area} м²\n${lines.join('\n')}\n${
      t.calculator.totalEstimate
    }: $${totalCost.toLocaleString()}`;
    onSendEstimate(summary);
    const el = document.querySelector('#contacts');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="calculator" className="py-16 lg:py-24 bg-[#F8F6F1] border-b border-[#1E1A16]/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="font-mono text-xs tracking-widest uppercase text-[#9E7E52] mb-3">
              {t.calculator.kicker}
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#1E1A16] leading-[1.1]">
              {t.calculator.title}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#6D6359] leading-relaxed max-w-md">
            {t.calculator.subtitle}
          </p>
        </div>

        {/* Top Area + Presets Control Bar */}
        <div className="p-6 sm:p-8 bg-[#EFECE5]/65 border border-[#1E1A16]/12 mb-8 space-y-6">
          <div className="grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5">
              <label
                htmlFor="area-input"
                className="block font-mono text-xs uppercase tracking-wider text-[#6D6359] mb-2"
              >
                {t.calculator.areaLabel}
              </label>
              <div className="flex items-center gap-4">
                <input
                  id="area-slider"
                  type="range"
                  min={15}
                  max={600}
                  step={5}
                  value={Math.min(area, 600)}
                  onChange={(e) => onAreaChange(Number(e.target.value))}
                  className="hwd-slider w-full cursor-pointer"
                />
                <div className="flex items-center border border-[#1E1A16]/20 bg-[#F8F6F1] shrink-0">
                  <input
                    id="area-input"
                    type="number"
                    inputMode="numeric"
                    min={10}
                    max={5000}
                    value={area}
                    onChange={(e) => {
                      const v = Math.max(10, Math.min(5000, Number(e.target.value) || 10));
                      onAreaChange(v);
                    }}
                    className="w-20 px-3 py-2 text-base sm:text-sm font-mono font-medium text-right bg-transparent focus:outline-none tabular-nums"
                  />
                  <span className="pr-3 text-xs font-mono text-[#6D6359]">м²</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 min-w-0">
              <div className="font-mono text-xs uppercase tracking-wider text-[#6D6359] mb-2">
                {t.calculator.presetsLabel}
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => applyPreset('full')}
                  className="px-3.5 py-2 text-xs font-medium bg-[#1E1A16] text-[#F8F6F1] hover:bg-[#2D2620] transition-colors sm:whitespace-nowrap text-left"
                >
                  {t.calculator.presets.fullProject}
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset('turnkey')}
                  className="px-3.5 py-2 text-xs font-medium bg-[#9E7E52] text-[#F8F6F1] hover:bg-[#826640] transition-colors sm:whitespace-nowrap text-left"
                >
                  {t.calculator.presets.turnkey}
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset('planning')}
                  className="px-3.5 py-2 text-xs font-medium border border-[#1E1A16]/20 text-[#1E1A16] hover:border-[#9E7E52] transition-colors sm:whitespace-nowrap text-left"
                >
                  {t.calculator.presets.planningOnly}
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset('clear')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#6D6359] hover:text-[#1E1A16] transition-colors whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.calculator.presets.clearAll}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main 2-Column Calculator Body */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Columns: Toggleable Services */}
          <div className="lg:col-span-7 min-w-0 space-y-6">
            {SERVICE_CATEGORIES.map((category) => {
              const items = SERVICES.filter((s) => s.categoryId === category.id);
              return (
                <div
                  key={category.id}
                  className="bg-[#EFECE5]/40 border border-[#1E1A16]/12 p-5 sm:p-6"
                >
                  <div className="font-mono text-xs text-[#9E7E52] mb-1">
                    {category.index}. {category.title[lang]}
                  </div>
                  <div className="divide-y divide-[#1E1A16]/10 mt-3">
                    {items.map((service) => {
                      const checked = selectedServiceIds.includes(service.id);
                      const qty = quantities[service.id] ?? service.defaultQuantity ?? 1;
                      const lineCost = computeLineCost(service);

                      return (
                        <div key={service.id} className="py-4 first:pt-2 last:pb-0">
                          <div className="flex items-start justify-between gap-4">
                            <button
                              type="button"
                              onClick={() => onToggleService(service.id)}
                              className="flex items-start gap-3 text-left group flex-1"
                            >
                              <span
                                className={`mt-0.5 w-5 h-5 border flex items-center justify-center shrink-0 transition-colors ${
                                  checked
                                    ? 'bg-[#1E1A16] border-[#1E1A16] text-[#F8F6F1]'
                                    : 'bg-[#F8F6F1] border-[#1E1A16]/30 group-hover:border-[#9E7E52]'
                                }`}
                              >
                                {checked && <Check className="w-3.5 h-3.5 text-[#DFC59F]" />}
                              </span>
                              <div>
                                <div className="text-sm sm:text-base font-medium text-[#1E1A16] group-hover:text-[#9E7E52] transition-colors">
                                  {service.title[lang]}
                                </div>
                                <div className="text-xs text-[#6D6359] mt-0.5">
                                  {service.priceDisplay[lang]}
                                </div>
                              </div>
                            </button>

                            <div className="font-mono text-sm font-medium text-[#1E1A16] tabular-nums shrink-0">
                              ${lineCost.toLocaleString()}
                            </div>
                          </div>

                          {/* Contextual Quantity / Budget Control when checked and non-sqm */}
                          {checked && service.unitType !== 'sqm' && (
                            <div className="mt-3 pl-8 flex flex-wrap items-center gap-3">
                              {service.unitType === 'percent' ? (
                                <label className="flex flex-wrap items-center gap-2 text-xs text-[#6D6359]">
                                  <span>{t.calculator.budgetInputLabel}:</span>
                                  <input
                                    type="number"
                                    inputMode="numeric"
                                    min={1000}
                                    step={1000}
                                    value={qty}
                                    onChange={(e) =>
                                      onQuantityChange(
                                        service.id,
                                        Math.max(1000, Number(e.target.value) || 1000)
                                      )
                                    }
                                    className="w-32 px-3 py-2 bg-[#F8F6F1] border border-[#1E1A16]/20 font-mono text-base sm:text-xs text-[#1E1A16] tabular-nums"
                                  />
                                </label>
                              ) : (
                                <div className="flex items-center gap-2 text-xs text-[#6D6359]">
                                  <span>{t.calculator.quantityLabel}:</span>
                                  <div className="inline-flex items-center border border-[#1E1A16]/20 bg-[#F8F6F1]">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        onQuantityChange(service.id, Math.max(1, qty - 1))
                                      }
                                      aria-label="Decrease"
                                      className="p-2.5 sm:p-1.5 min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 flex items-center justify-center hover:bg-[#EFECE5]"
                                    >
                                      <Minus className="w-3.5 h-3.5 sm:w-3 sm:h-3" />
                                    </button>
                                    <span className="px-3 font-mono text-xs text-[#1E1A16] tabular-nums">
                                      {qty} {service.unitLabel[lang]}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => onQuantityChange(service.id, qty + 1)}
                                      aria-label="Increase"
                                      className="p-2.5 sm:p-1.5 min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 flex items-center justify-center hover:bg-[#EFECE5]"
                                    >
                                      <Plus className="w-3.5 h-3.5 sm:w-3 sm:h-3" />
                                    </button>
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right 5 Columns: Sticky Receipt / Summary */}
          <div className="lg:col-span-5 min-w-0 lg:sticky lg:top-24 bg-[#1E1A16] text-[#F8F6F1] p-5 sm:p-8 border border-[#1E1A16]">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#F8F6F1]/15">
              <div>
                <h3 className="font-serif text-2xl font-medium">{t.calculator.summaryTitle}</h3>
                <div className="text-xs font-mono text-[#DFC59F] mt-1 tabular-nums">
                  {t.calculator.perSqmHint}: {area} м²
                </div>
              </div>
              <div className="text-right">
                <div className="text-[11px] font-mono uppercase text-[#F8F6F1]/60">
                  {t.calculator.selectedCount}
                </div>
                <div className="font-mono text-lg tabular-nums">{selectedServices.length}</div>
              </div>
            </div>

            {selectedServices.length === 0 ? (
              <div className="py-10 text-center text-sm text-[#F8F6F1]/65 border border-dashed border-[#F8F6F1]/20 px-4">
                {t.calculator.emptyState}
              </div>
            ) : (
              <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1 mb-6">
                {selectedServices.map((s) => (
                  <div
                    key={s.id}
                    className="flex items-baseline justify-between gap-4 text-sm py-1.5 border-b border-[#F8F6F1]/10"
                  >
                    <div className="text-[#F8F6F1]/90">
                      <span>{s.title[lang]}</span>
                      <span className="block text-[11px] font-mono text-[#F8F6F1]/55">
                        {s.priceDisplay[lang]}
                      </span>
                    </div>
                    <div className="font-mono tabular-nums text-[#DFC59F] shrink-0">
                      ${computeLineCost(s).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="pt-4 border-t border-[#F8F6F1]/20 space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-[#F8F6F1]/75">{t.calculator.estimatedDuration}</span>
                <span className="font-mono text-sm tabular-nums text-[#F8F6F1]">
                  {estimateWeeks > 0 ? `~${estimateWeeks} ${t.calculator.weeksUnit}` : '—'}
                </span>
              </div>

              <div className="flex items-baseline justify-between pt-2">
                <span className="text-base font-medium">{t.calculator.totalEstimate}</span>
                <span className="font-serif text-4xl font-medium text-[#DFC59F] tabular-nums">
                  ${totalCost.toLocaleString()}
                </span>
              </div>
            </div>

            <button
              type="button"
              disabled={selectedServices.length === 0}
              onClick={handleSendToContact}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#9E7E52] text-[#F8F6F1] hover:bg-[#826640] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <span>{t.calculator.sendEstimateBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <p className="mt-4 text-[11px] text-[#F8F6F1]/55 leading-relaxed">
              {t.calculator.disclaimer}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
