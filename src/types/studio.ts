export type LanguageCode = 'uk' | 'en' | 'de' | 'fr' | 'es';

export interface LanguageOption {
  code: LanguageCode;
  shortLabel: string;
  nativeName: string;
  adaptationNote: string;
}

export type ServiceUnitType = 'sqm' | 'flat' | 'percent' | 'visit' | 'hour' | 'meeting' | 'session';

export interface ServiceItem {
  id: string;
  categoryId: string;
  title: Record<LanguageCode, string>;
  description: Record<LanguageCode, string>;
  priceDisplay: Record<LanguageCode, string>;
  unitType: ServiceUnitType;
  baseRate: number; // USD per unit, or percentage (e.g. 7 for 7%)
  defaultQuantity?: number;
  unitLabel: Record<LanguageCode, string>;
}

export interface ServiceCategory {
  id: string;
  index: string;
  title: Record<LanguageCode, string>;
  subtitle: Record<LanguageCode, string>;
}

export interface PortfolioWork {
  id: string;
  title: Record<LanguageCode, string>;
  category: 'residential' | 'commercial' | 'investment';
  categoryLabel: Record<LanguageCode, string>;
  area: number;
  location: Record<LanguageCode, string>;
  year: string;
  style: Record<LanguageCode, string>;
  task: Record<LanguageCode, string>;
  solution: Record<LanguageCode, string>;
  materials: Record<LanguageCode, string[]>;
  image: string;
}

export interface ProjectDeliverableExample {
  id: string;
  index: string;
  title: Record<LanguageCode, string>;
  subtitle: Record<LanguageCode, string>;
  description: Record<LanguageCode, string>;
  specs: Record<LanguageCode, string[]>;
  image: string;
  schematicType: 'floorplan' | 'lighting' | 'elevations' | 'materials';
}

export interface ObjectTypeItem {
  id: string;
  title: Record<LanguageCode, string>;
  description: Record<LanguageCode, string>;
}

export interface ObjectCategory {
  id: 'residential' | 'commercial' | 'investment';
  index: string;
  title: Record<LanguageCode, string>;
  countLabel: Record<LanguageCode, string>;
  focus: Record<LanguageCode, string>;
  items: ObjectTypeItem[];
}

export interface ProcessSubstep {
  title: Record<LanguageCode, string>;
  description: Record<LanguageCode, string>;
}

export interface ProcessStep {
  id: string;
  index: string;
  shortTitle: Record<LanguageCode, string>;
  fullTitle: Record<LanguageCode, string>;
  duration: Record<LanguageCode, string>;
  deliverable: Record<LanguageCode, string>;
  substeps: ProcessSubstep[];
}

export interface TeamRole {
  id: string;
  role: Record<LanguageCode, string>;
  focus: Record<LanguageCode, string>;
  deliverables: Record<LanguageCode, string>;
  experience: string;
}

export interface HeroSlide {
  id: string;
  index: string;
  title: Record<LanguageCode, string>;
  subtitle: Record<LanguageCode, string>;
  meta: Record<LanguageCode, string>;
  image: string;
  linkedWorkId: string;
}
