import { LanguageCode } from '../types/studio';

export interface StudioTranslations {
  nav: {
    home: string;
    about: string;
    aboutStudio: string;
    aboutTeam: string;
    aboutWorkflow: string;
    aboutGuarantees: string;
    services: string;
    works: string;
    examples: string;
    objects: string;
    steps: string;
    calculator: string;
    contacts: string;
    fullMenu: string;
    closeMenu: string;
    languageLabel: string;
    languageAdaptationTitle: string;
  };
  hero: {
    kicker: string;
    ctaPrimary: string;
    ctaSecondary: string;
    prevSlide: string;
    nextSlide: string;
    metrics: { label: string; value: string }[];
  };
  about: {
    kicker: string;
    title: string;
    lead: string;
    tabs: {
      studio: string;
      team: string;
      workflow: string;
      guarantees: string;
    };
    studioBlock: {
      heading: string;
      paragraphs: string[];
      pillars: { index: string; title: string; text: string }[];
    };
    teamBlock: {
      heading: string;
      subtitle: string;
      experienceLabel: string;
      deliverablesLabel: string;
    };
    workflowBlock: {
      heading: string;
      subtitle: string;
      principles: { index: string; title: string; desc: string }[];
    };
    guaranteesBlock: {
      heading: string;
      subtitle: string;
      clauses: { index: string; title: string; detail: string }[];
    };
  };
  services: {
    kicker: string;
    title: string;
    subtitle: string;
    addToCalc: string;
    addedToCalc: string;
    goToCalc: string;
  };
  works: {
    kicker: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      residential: string;
      commercial: string;
      investment: string;
    };
    areaLabel: string;
    styleLabel: string;
    taskLabel: string;
    solutionLabel: string;
    materialsLabel: string;
    viewCase: string;
    closeModal: string;
  };
  examples: {
    kicker: string;
    title: string;
    subtitle: string;
    specsTitle: string;
    blueprintBadge: string;
    previewLabel: string;
  };
  objects: {
    kicker: string;
    title: string;
    subtitle: string;
    allTab: string;
  };
  steps: {
    kicker: string;
    title: string;
    guaranteeBanner: string;
    timelineTitle: string;
    durationLabel: string;
    resultLabel: string;
  };
  calculator: {
    kicker: string;
    title: string;
    subtitle: string;
    areaLabel: string;
    presetsLabel: string;
    presets: {
      fullProject: string;
      turnkey: string;
      planningOnly: string;
      clearAll: string;
    };
    summaryTitle: string;
    selectedCount: string;
    emptyState: string;
    totalEstimate: string;
    estimatedDuration: string;
    weeksUnit: string;
    perSqmHint: string;
    budgetInputLabel: string;
    quantityLabel: string;
    sendEstimateBtn: string;
    disclaimer: string;
  };
  footer: {
    kicker: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    addressValue: string;
    phoneLabel: string;
    emailLabel: string;
    hoursLabel: string;
    hoursValue: string;
    mapTitle: string;
    mapSubtitle: string;
    zoomIn: string;
    zoomOut: string;
    centerPin: string;
    formTitle: string;
    namePlaceholder: string;
    phonePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    estimateAttached: string;
    submitBtn: string;
    successTitle: string;
    successText: string;
    newRequestBtn: string;
    errorRequired: string;
    errorEmail: string;
    rights: string;
    navigationTitle: string;
    socialsTitle: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, StudioTranslations> = {
  uk: {
    nav: {
      home: 'Головна',
      about: 'Про нас',
      aboutStudio: 'Про студію',
      aboutTeam: 'Команда',
      aboutWorkflow: 'Як ми працюємо',
      aboutGuarantees: 'Гарантії та договір',
      services: 'Послуги та ціни',
      works: 'Наші роботи',
      examples: 'Приклади проєктів',
      objects: 'Об’єкти',
      steps: 'Етапи (5 кроків)',
      calculator: 'Калькулятор',
      contacts: 'Контакти',
      fullMenu: 'Навігація',
      closeMenu: 'Закрити',
      languageLabel: 'Мова інтерфейсу',
      languageAdaptationTitle: 'Мовна адаптація активна',
    },
    hero: {
      kicker: 'Студія архітектурного дизайну інтер’єрів',
      ctaPrimary: 'Розрахувати вартість',
      ctaSecondary: 'Деталі проєкту',
      prevSlide: 'Попередній проєкт',
      nextSlide: 'Наступний проєкт',
      metrics: [
        { value: '12+', label: 'Років архітектурної практики' },
        { value: '180+', label: 'Реалізованих приватних та комерційних об’єктів' },
        { value: '5', label: 'Чітких етапів погодження до початку ремонту' },
        { value: '100%', label: 'Фіксація строків та бюджету в договорі' },
      ],
    },
    about: {
      kicker: 'Про нас',
      title: 'Простір, у якому тиша має архітектурну форму',
      lead: 'Huge World of Design поєднує масштаб просторового мислення, інженерну дисципліну та тактильну естетику натуральних матеріалів.',
      tabs: {
        studio: '01 · Про студію',
        team: '02 · Команда',
        workflow: '03 · Як ми працюємо',
        guarantees: '04 · Гарантії та договір',
      },
      studioBlock: {
        heading: 'Філософія бренду Huge World of Design',
        paragraphs: [
          'Ми створюємо інтер’єри, які не втомлюють візуальним шумом і не втрачають актуальності через п’ять чи десять років. У основі кожного проєкту — чесні натуральні матеріали: травертин, вапняк, копчений дуб, матова бронза та фактурний льон.',
          'Для нас дизайн починається з архітектури та сценаріїв життя або бізнесу. Перш ніж обирати відтінок стін чи форму світильника, ми перевіряємо інсоляцію, акустику, ергономіку проходів та інженерні вузли.',
        ],
        pillars: [
          {
            index: '01',
            title: 'Масштаб мислення',
            text: 'Бачимо об’єкт цілісно: від конструктиву перегородок і прихованих комунікацій до тактильності дверної ручки.',
          },
          {
            index: '02',
            title: 'Спокійна естетика',
            text: 'Теплі монохромні палітри, вивірені пропорції та відсутність випадкових декоративних деталей.',
          },
          {
            index: '03',
            title: 'Точність реалізації',
            text: 'Проєктуємо виключно з реальних матеріалів і позицій, які можна замовити в рамках узгодженого бюджету.',
          },
        ],
      },
      teamBlock: {
        heading: 'Мультидисциплінарна команда під єдиним керівництвом',
        subtitle: 'Над кожним проєктом працює злагоджена група вузькопрофільних спеціалістів — від обмірів до здачі об’єкта.',
        experienceLabel: 'Досвід',
        deliverablesLabel: 'Зона відповідальності',
      },
      workflowBlock: {
        heading: 'Прозора логіка співпраці',
        subtitle: 'Жодних прихованих доплат чи незрозумілих кроків. Ви бачите прогрес у реальному часі та затверджуєте кожен етап.',
        principles: [
          {
            index: '01',
            title: 'Єдиний проєктний менеджер',
            desc: 'Усі комунікації, правки, графіки та питання підрядників консолідуються в одному вікні — ви не витрачаєте час на рутину.',
          },
          {
            index: '02',
            title: 'Поетапна фіксація рішень',
            desc: 'Переходимо до візуалізацій лише після затвердження планування, а до креслень — після погодження мудбордів і ракурсів.',
          },
          {
            index: '03',
            title: 'Реальна комплектація на старті',
            desc: 'Кошторис з артикулами й контактами постачальників формується паралельно з проєктом, щоб уникнути сюрпризів на етапі закупівель.',
          },
          {
            index: '04',
            title: 'Щільний супровід будівельників',
            desc: 'Пояснюємо кожен вузол майстрам на майданчику та оперативно реагуємо на технічні нюанси під час ремонту.',
          },
        ],
      },
      guaranteesBlock: {
        heading: 'Юридична прозорість, договір та гарантії',
        subtitle: 'Усі взаємовідносини регулюються офіційним договором із чіткою фіксацією обсягу робіт, строків та відповідальності сторін.',
        clauses: [
          {
            index: '01',
            title: 'Фіксована вартість у договорі',
            detail: 'Ціна за квадратний метр та обрані пакети послуг фіксуються на момент підписання і не змінюються в процесі роботи.',
          },
          {
            index: '02',
            title: 'Календарний план із пенею за прострочення',
            detail: 'Кожен із 5 етапів має точні дати здачі. Студія несе фінансову відповідальність за дотримання погодженого графіка.',
          },
          {
            index: '03',
            title: 'Поетапна оплата за фактом приймання',
            detail: 'Оплата розбита на прозорі транші, прив’язані до підписання актів погодження конкретного етапу.',
          },
          {
            index: '04',
            title: 'Гарантія технічної відповідності',
            detail: 'Усі креслення відповідають будівельним, санітарним та протипожежним нормам; під час авторського нагляду ми усуваємо будь-які питання бригади за 24 години.',
          },
        ],
      },
    },
    services: {
      kicker: 'Послуги та ціни',
      title: 'Прозора структура послуг без прихованих умов',
      subtitle: 'Ви можете замовити повний цикл створення інтер’єру або обрати лише потрібні напрями та додати їх у калькулятор.',
      addToCalc: 'Додати в калькулятор',
      addedToCalc: 'Додано в калькулятор',
      goToCalc: 'Перейти до розрахунку',
    },
    works: {
      kicker: 'Наші роботи',
      title: 'Реалізовані та концептуальні кейси',
      subtitle: 'Кожен інтер’єр — це відповідь на архітектурні умови, сценарії життя та інвестиційні задачі власника.',
      filters: {
        all: 'Усі кейси',
        residential: 'Житлові',
        commercial: 'Комерційні',
        investment: 'Інвестиційні',
      },
      areaLabel: 'Площа',
      styleLabel: 'Стиль',
      taskLabel: 'Задача',
      solutionLabel: 'Архітектурне рішення',
      materialsLabel: 'Ключові матеріали',
      viewCase: 'Детальніше про кейс',
      closeModal: 'Закрити',
    },
    examples: {
      kicker: 'Приклади проєктів',
      title: 'Що саме ви отримуєте на руки',
      subtitle: 'Познайомтеся з наповненням наших альбомів: від точних будівельних креслень і схем електрики до фізичних зразків матеріалів.',
      specsTitle: 'Склад документації:',
      blueprintBadge: 'Приклад складу альбому',
      previewLabel: 'Інтерактивна схема аркуша',
    },
    objects: {
      kicker: 'Об’єкти',
      title: 'Типологія просторів, з якими ми працюємо',
      subtitle: 'Адаптуємо методику проєктування під житловий комфорт, комерційну ефективність чи інвестиційну ліквідність.',
      allTab: 'Усі напрями',
    },
    steps: {
      kicker: 'Етапи роботи',
      title: 'П’ять кроків до вашого інтер’єру',
      guaranteeBanner: 'Кожен етап завершується погодженням — ви точно знаєте, що отримаєте, ще до початку ремонту.',
      timelineTitle: 'Зведена шкала етапів і термінів',
      durationLabel: 'Термін',
      resultLabel: 'Результат',
    },
    calculator: {
      kicker: 'Інтерактивний калькулятор',
      title: 'Розрахуйте вартість вашого проєкту',
      subtitle: 'Вкажіть площу приміщення, оберіть необхідні послуги або скористайтеся готовим пакетом — сума оновиться миттєво.',
      areaLabel: 'Площа об’єкта (м²)',
      presetsLabel: 'Швидкі пакети:',
      presets: {
        fullProject: 'Повний дизайн-проєкт',
        turnkey: 'Проєкт + Комплектація + Нагляд',
        planningOnly: 'Тільки планування + Консультація',
        clearAll: 'Очистити вибір',
      },
      summaryTitle: 'Деталізація розрахунку',
      selectedCount: 'Обрано позицій',
      emptyState: 'Оберіть хоча б одну послугу ліворуч, щоб побачити прозорий кошторис.',
      totalEstimate: 'Орієнтовна сума',
      estimatedDuration: 'Орієнтовний термін розробки',
      weeksUnit: 'тиж.',
      perSqmHint: 'Тарифи базуються на площі',
      budgetInputLabel: 'Бюджет закупівель ($)',
      quantityLabel: 'Кількість',
      sendEstimateBtn: 'Замовити проєкт за цим розрахунком',
      disclaimer: '* Розрахунок є попереднім. Остаточна вартість і точні строки фіксуються в офіційному договорі після огляду об’єкта.',
    },
    footer: {
      kicker: 'Контакти та локація',
      title: 'Обговоримо ваш майбутній простір',
      subtitle: 'Запрошуємо на каву в нашу одеську студію або онлайн-зустріч з головним архітектором.',
      addressLabel: 'Адреса студії',
      addressValue: 'вул. Рішельєвська, 28, оф. 12, Одеса',
      phoneLabel: 'Телефон',
      emailLabel: 'Електронна пошта',
      hoursLabel: 'Графік роботи',
      hoursValue: 'Пн – Пт: 09:30 – 19:00 · Сб: за записом',
      mapTitle: 'Інтерактивна мапа студії',
      mapSubtitle: 'Приморський район · 5 хв від Оперного театру',
      zoomIn: 'Наблизити',
      zoomOut: 'Віддалити',
      centerPin: 'Центрувати на студії',
      formTitle: 'Форма швидкого зв’язку',
      namePlaceholder: 'Ваше ім’я',
      phonePlaceholder: 'Телефон (+380 48 ...)',
      emailPlaceholder: 'Електронна пошта',
      messagePlaceholder: 'Коротко опишіть об’єкт, площу та бажані терміни...',
      estimateAttached: 'Додано розрахунок із калькулятора',
      submitBtn: 'Надіслати запит',
      successTitle: 'Дякуємо, запит отримано',
      successText: 'Проєктний менеджер Huge World of Design зв’яжеться з вами протягом робочого дня для узгодження деталей.',
      newRequestBtn: 'Надіслати ще один запит',
      errorRequired: 'Будь ласка, вкажіть ваше ім’я та контактний телефон або email.',
      errorEmail: 'Перевірте коректність електронної пошти.',
      rights: 'Усі права захищено.',
      navigationTitle: 'Розділи',
      socialsTitle: 'Соціальні мережі',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      aboutStudio: 'About Studio',
      aboutTeam: 'Team',
      aboutWorkflow: 'How We Work',
      aboutGuarantees: 'Guarantees & Contract',
      services: 'Services & Pricing',
      works: 'Selected Works',
      examples: 'Project Examples',
      objects: 'Spaces',
      steps: 'Process (5 Steps)',
      calculator: 'Calculator',
      contacts: 'Contacts',
      fullMenu: 'Menu',
      closeMenu: 'Close',
      languageLabel: 'Interface Language',
      languageAdaptationTitle: 'Language adaptation active',
    },
    hero: {
      kicker: 'Architectural Interior Design Studio',
      ctaPrimary: 'Calculate Estimate',
      ctaSecondary: 'View Case Study',
      prevSlide: 'Previous project',
      nextSlide: 'Next project',
      metrics: [
        { value: '12+', label: 'Years of architectural practice' },
        { value: '180+', label: 'Completed residential & commercial spaces' },
        { value: '5', label: 'Structured approval stages before build' },
        { value: '100%', label: 'Contract-locked deadlines & budgets' },
      ],
    },
    about: {
      kicker: 'About Us',
      title: 'Spaces Where Quietness Takes Architectural Form',
      lead: 'Huge World of Design unites broad spatial thinking, engineering rigor, and the tactile honesty of natural materials.',
      tabs: {
        studio: '01 · Studio',
        team: '02 · Team',
        workflow: '03 · How We Work',
        guarantees: '04 · Guarantees & Contract',
      },
      studioBlock: {
        heading: 'The Huge World of Design Philosophy',
        paragraphs: [
          'We design interiors free from visual noise that age gracefully over decades. Every space is grounded in authentic materials: honed travertine, warm limestone, smoked oak, brushed bronze, and woven linen.',
          'For us, design begins with architecture and daily human or business flow. Before selecting a single paint tone or pendant, we audit daylight orientation, acoustics, ergonomic clearances, and MEP junctions.',
        ],
        pillars: [
          {
            index: '01',
            title: 'Scale of Thinking',
            text: 'We treat every space holistically—from structural partitions and concealed utilities down to the tactile weight of a door handle.',
          },
          {
            index: '02',
            title: 'Calm Aesthetics',
            text: 'Warm monochrome palettes, balanced proportions, and zero decorative clutter.',
          },
          {
            index: '03',
            title: 'Build Precision',
            text: 'We specify exclusively real, in-stock materials and fixtures aligned with your approved budget.',
          },
        ],
      },
      teamBlock: {
        heading: 'Multidisciplinary Team Under One Direction',
        subtitle: 'Each project is executed by a dedicated group of specialists from initial laser survey to final handover.',
        experienceLabel: 'Experience',
        deliverablesLabel: 'Scope of Ownership',
      },
      workflowBlock: {
        heading: 'Transparent Collaboration Logic',
        subtitle: 'No hidden fees or vague milestones. You track progress continuously and sign off on every stage.',
        principles: [
          {
            index: '01',
            title: 'Single Project Director',
            desc: 'All communication, revisions, schedules, and contractor queries flow through one dedicated point of contact.',
          },
          {
            index: '02',
            title: 'Stage-Gated Approvals',
            desc: 'We move to 3D renders only after floor plans are locked, and to blueprints only after moodboards and angles are approved.',
          },
          {
            index: '03',
            title: 'Live Procurement Schedules',
            desc: 'Itemized SKU schedules and supplier quotes are built alongside the design so there are zero surprises during purchasing.',
          },
          {
            index: '04',
            title: 'Close Contractor Support',
            desc: 'We brief craftsmen directly on site and resolve unforeseen technical nuances rapidly during renovation.',
          },
        ],
      },
      guaranteesBlock: {
        heading: 'Legal Transparency, Contract & Guarantees',
        subtitle: 'Every engagement is governed by a formal contract locking scope, schedule, liability, and warranty terms.',
        clauses: [
          {
            index: '01',
            title: 'Contract-Locked Pricing',
            detail: 'Per-square-meter rates and selected service packages are fixed upon signing and never increase mid-project.',
          },
          {
            index: '02',
            title: 'Guaranteed Milestones with Penalties',
            detail: 'Each of the 5 stages carries strict delivery dates backed by contractual financial accountability.',
          },
          {
            index: '03',
            title: 'Milestone-Based Payments',
            detail: 'Payments are split into transparent tranches tied directly to your formal sign-off on completed stages.',
          },
          {
            index: '04',
            title: 'Technical Code Compliance',
            detail: 'All drawings adhere to structural, sanitary, and fire regulations; during supervision we answer crew queries within 24 hours.',
          },
        ],
      },
    },
    services: {
      kicker: 'Services & Pricing',
      title: 'Clear Service Architecture Without Hidden Extras',
      subtitle: 'Commission a full-cycle architectural interior or toggle individual services directly into the live cost calculator.',
      addToCalc: 'Add to calculator',
      addedToCalc: 'Added to calculator',
      goToCalc: 'Jump to estimate',
    },
    works: {
      kicker: 'Selected Works',
      title: 'Completed & Conceptual Case Studies',
      subtitle: 'Every interior is a tailored response to architectural geometry, lifestyle choreography, or commercial ROI.',
      filters: {
        all: 'All Cases',
        residential: 'Residential',
        commercial: 'Commercial',
        investment: 'Investment',
      },
      areaLabel: 'Area',
      styleLabel: 'Style',
      taskLabel: 'Challenge',
      solutionLabel: 'Architectural Solution',
      materialsLabel: 'Key Materials',
      viewCase: 'View Case Study',
      closeModal: 'Close',
    },
    examples: {
      kicker: 'Project Examples',
      title: 'What You Actually Receive',
      subtitle: 'Explore the depth of our deliverables: from millimeter-accurate blueprints and lighting schematics to physical material boards.',
      specsTitle: 'Album Contents:',
      blueprintBadge: 'Deliverable Breakdown',
      previewLabel: 'Interactive Sheet Schematic',
    },
    objects: {
      kicker: 'Spaces',
      title: 'Property Typologies We Design',
      subtitle: 'We tailor our architectural methodology to residential comfort, commercial brand performance, or investment yield.',
      allTab: 'All Categories',
    },
    steps: {
      kicker: 'Workflow',
      title: 'Five Steps to Your Interior',
      guaranteeBanner: 'Every stage ends with formal sign-off — you know exactly what you will receive before renovation starts.',
      timelineTitle: 'Summary Schedule of Stages & Durations',
      durationLabel: 'Timeline',
      resultLabel: 'Deliverable',
    },
    calculator: {
      kicker: 'Interactive Calculator',
      title: 'Estimate Your Project Scope',
      subtitle: 'Set your floor area, toggle individual services or choose a curated bundle — your itemized estimate updates in real time.',
      areaLabel: 'Property Area (m²)',
      presetsLabel: 'Quick Bundles:',
      presets: {
        fullProject: 'Full Design Project',
        turnkey: 'Project + Procurement + Supervision',
        planningOnly: 'Layout Plan + Consultation',
        clearAll: 'Clear Selection',
      },
      summaryTitle: 'Itemized Estimate',
      selectedCount: 'Selected items',
      emptyState: 'Select at least one service on the left to build your transparent estimate.',
      totalEstimate: 'Estimated Total',
      estimatedDuration: 'Estimated Design Timeline',
      weeksUnit: 'wks',
      perSqmHint: 'Area-based fees calculated for',
      budgetInputLabel: 'Procurement Budget ($)',
      quantityLabel: 'Quantity',
      sendEstimateBtn: 'Request Project With This Estimate',
      disclaimer: '* Preliminary estimate. Final pricing and exact milestone dates are fixed in the contract following property inspection.',
    },
    footer: {
      kicker: 'Contacts & Location',
      title: 'Let’s Discuss Your Future Space',
      subtitle: 'Visit our studio for an espresso or schedule an online consultation with our Principal Architect.',
      addressLabel: 'Studio Address',
      addressValue: '28 Rishelievska St, Suite 12, Odesa',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      hoursLabel: 'Working Hours',
      hoursValue: 'Mon – Fri: 09:30 – 19:00 · Sat: by appointment',
      mapTitle: 'Interactive Studio Map',
      mapSubtitle: 'Prymorskyi District · 5 min walk from Odesa Opera House',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      centerPin: 'Center on studio',
      formTitle: 'Quick Inquiry Form',
      namePlaceholder: 'Your name',
      phonePlaceholder: 'Phone number',
      emailPlaceholder: 'Email address',
      messagePlaceholder: 'Briefly describe your property, area, and target timeline...',
      estimateAttached: 'Calculator estimate attached',
      submitBtn: 'Send Inquiry',
      successTitle: 'Thank You — Inquiry Received',
      successText: 'A Project Director from Huge World of Design will reach out within one business day.',
      newRequestBtn: 'Send another inquiry',
      errorRequired: 'Please enter your name and phone number or email.',
      errorEmail: 'Please provide a valid email address.',
      rights: 'All rights reserved.',
      navigationTitle: 'Navigation',
      socialsTitle: 'Social Channels',
    },
  },
  de: {
    nav: {
      home: 'Startseite',
      about: 'Über uns',
      aboutStudio: 'Über das Studio',
      aboutTeam: 'Team',
      aboutWorkflow: 'Arbeitsweise',
      aboutGuarantees: 'Garantien & Vertrag',
      services: 'Leistungen & Preise',
      works: 'Projekte',
      examples: 'Projektbeispiele',
      objects: 'Objekte',
      steps: '5 Schritte',
      calculator: 'Kalkulator',
      contacts: 'Kontakt',
      fullMenu: 'Menü',
      closeMenu: 'Schließen',
      languageLabel: 'Sprache',
      languageAdaptationTitle: 'Sprachanpassung aktiv',
    },
    hero: {
      kicker: 'Studio für architektonische Innenarchitektur',
      ctaPrimary: 'Kosten berechnen',
      ctaSecondary: 'Projekt ansehen',
      prevSlide: 'Vorheriges Projekt',
      nextSlide: 'Nächstes Projekt',
      metrics: [
        { value: '12+', label: 'Jahre Architekturpraxis' },
        { value: '180+', label: 'Realisierte Privat- und Gewerbeobjekte' },
        { value: '5', label: 'Klare Freigabephasen vor Baubeginn' },
        { value: '100%', label: 'Vertragliche Termin- & Budgetbindung' },
      ],
    },
    about: {
      kicker: 'Über uns',
      title: 'Räume, in denen Ruhe architektonische Form annimmt',
      lead: 'Huge World of Design verbindet räumliches Denken im großen Maßstab, Ingenieurspräzision und die stille Ästhetik echter Materialien.',
      tabs: {
        studio: '01 · Studio',
        team: '02 · Team',
        workflow: '03 · Arbeitsweise',
        guarantees: '04 · Garantien & Vertrag',
      },
      studioBlock: {
        heading: 'Die Philosophie von Huge World of Design',
        paragraphs: [
          'Wir gestalten Innenräume ohne visuellen Lärm, die über Jahrzehnte hinweg zeitlos bleiben. Jeder Entwurf basiert auf echten Naturmaterialien: geschliffenem Travertin, Kalkstein, Räuchereiche, matter Bronze und Naturleinen.',
          'Design beginnt für uns bei der Architektur und den Abläufen des Lebens oder Geschäfts. Vor der Farb- oder Leuchtenwahl prüfen wir Lichteinfall, Akustik, Laufwege und Haustechnik.',
        ],
        pillars: [
          {
            index: '01',
            title: 'Ganzheitlicher Maßstab',
            text: 'Von der Wandstatik und verborgenen Haustechnik bis zur Haptik eines Türgriffs denken wir jedes Detail zusammen.',
          },
          {
            index: '02',
            title: 'Ruhige Ästhetik',
            text: 'Warme monochrome Paletten, ausgewogene Proportionen und Verzicht auf beliebige Dekoration.',
          },
          {
            index: '03',
            title: 'Ausführungssicherheit',
            text: 'Wir planen ausschließlich mit real lieferbaren Materialien innerhalb Ihres vereinbarten Budgets.',
          },
        ],
      },
      teamBlock: {
        heading: 'Interdisziplinäres Team unter einer Leitung',
        subtitle: 'Jedes Objekt wird von spezialisierten Architekten, Innenarchitekten, 3D-Artists und Einkäufern begleitet.',
        experienceLabel: 'Erfahrung',
        deliverablesLabel: 'Verantwortungsbereich',
      },
      workflowBlock: {
        heading: 'Transparente Zusammenarbeitslogik',
        subtitle: 'Keine versteckten Kosten, volle Terminklarheit und verbindliche Freigabe nach jeder Leistungsphase.',
        principles: [
          {
            index: '01',
            title: 'Zentraler Projektleiter',
            desc: 'Alle Abstimmungen, Korrekturen und Handwerkerfragen laufen über eine feste Ansprechperson.',
          },
          {
            index: '02',
            title: 'Phasenweise Freigabe',
            desc: '3D-Visualisierungen starten erst nach Grundrissfreigabe; Baupläne erst nach Abnahme der Moodboards.',
          },
          {
            index: '03',
            title: 'Reale Bemusterung von Beginn an',
            desc: 'Kostenlisten mit exakten Artikelnummern entstehen parallel zum Entwurf – ohne böse Überraschungen.',
          },
          {
            index: '04',
            title: 'Enge Baubegleitung',
            desc: 'Wir erläutern den Handwerkern jedes Detail vor Ort und lösen technische Fragen umgehend.',
          },
        ],
      },
      guaranteesBlock: {
        heading: 'Rechtssicherheit, Vertrag & Garantien',
        subtitle: 'Ein detaillierter Architektenvertrag regelt Leistungsumfang, Fristen, Vergütung und Haftung verbindlich.',
        clauses: [
          {
            index: '01',
            title: 'Vertragliche Preisgarantie',
            detail: 'Der Quadratmeterpreis und die gewählten Pakete werden bei Vertragsabschluss fixiert.',
          },
          {
            index: '02',
            title: 'Verbindlicher Terminplan',
            detail: 'Jede der 5 Phasen hat feste Liefertermine inklusive vertraglicher Verzugshaftung.',
          },
          {
            index: '03',
            title: 'Zahlung nach Leistungsabnahme',
            detail: 'Transparente Teilzahlungen jeweils erst nach Ihrer schriftlichen Phasenfreigabe.',
          },
          {
            index: '04',
            title: 'Normgerechte Planung',
            detail: 'Alle Pläne erfüllen Bau-, Hygiene- und Brandschutzvorschriften; Rückfragen auf der Baustelle klären wir binnen 24h.',
          },
        ],
      },
    },
    services: {
      kicker: 'Leistungen & Preise',
      title: 'Klare Leistungsstruktur ohne versteckte Zusatzkosten',
      subtitle: 'Beauftragen Sie das Komplettpaket oder fügen Sie einzelne Module direkt Ihrem Kostenkalkulator hinzu.',
      addToCalc: 'In den Kalkulator',
      addedToCalc: 'Im Kalkulator',
      goToCalc: 'Zur Berechnung',
    },
    works: {
      kicker: 'Unsere Projekte',
      title: 'Realisierte & konzeptionelle Referenzen',
      subtitle: 'Jedes Interieur ist eine maßgeschneiderte Antwort auf Architektur, Alltagskultur oder wirtschaftliche Ziele.',
      filters: {
        all: 'Alle Projekte',
        residential: 'Wohnen',
        commercial: 'Gewerbe',
        investment: 'Investment',
      },
      areaLabel: 'Fläche',
      styleLabel: 'Stil',
      taskLabel: 'Aufgabe',
      solutionLabel: 'Architektonische Lösung',
      materialsLabel: 'Schlüsselmaterialien',
      viewCase: 'Details ansehen',
      closeModal: 'Schließen',
    },
    examples: {
      kicker: 'Projektbeispiele',
      title: 'Was Sie konkret erhalten',
      subtitle: 'Einblick in unsere Planungsunterlagen: von millimetergenauen Ausführungsplänen bis zur physischen Materialbox.',
      specsTitle: 'Inhalt der Unterlagen:',
      blueprintBadge: 'Dokumentationsbeispiel',
      previewLabel: 'Interaktive Planansicht',
    },
    objects: {
      kicker: 'Objekttypen',
      title: 'Räume, auf die wir spezialisiert sind',
      subtitle: 'Wir passen unsere Planungsmethodik präzise an Wohnkomfort, Markenauftritt oder Investmentrendite an.',
      allTab: 'Alle Bereiche',
    },
    steps: {
      kicker: 'Projektablauf',
      title: 'Fünf Schritte zu Ihrem Interieur',
      guaranteeBanner: 'Jede Phase endet mit Ihrer Freigabe – Sie wissen genau, was Sie erhalten, noch bevor der Umbau beginnt.',
      timelineTitle: 'Übersicht der Phasen und Laufzeiten',
      durationLabel: 'Dauer',
      resultLabel: 'Ergebnis',
    },
    calculator: {
      kicker: 'Interaktiver Kalkulator',
      title: 'Berechnen Sie Ihr Projektbudget',
      subtitle: 'Geben Sie die Fläche ein und wählen Sie gewünschte Leistungen oder ein Paket – die Gesamtsumme aktualisiert sich sofort.',
      areaLabel: 'Objektfläche (m²)',
      presetsLabel: 'Schnellpakete:',
      presets: {
        fullProject: 'Komplettes Designprojekt',
        turnkey: 'Projekt + Ausstattung + Bauaufsicht',
        planningOnly: 'Nur Grundriss + Beratung',
        clearAll: 'Auswahl leeren',
      },
      summaryTitle: 'Kostenaufstellung',
      selectedCount: 'Gewählte Positionen',
      emptyState: 'Wählen Sie links mindestens eine Leistung aus, um die Berechnung anzuzeigen.',
      totalEstimate: 'Geschätzte Gesamtsumme',
      estimatedDuration: 'Geschätzte Planungsdauer',
      weeksUnit: 'Wo.',
      perSqmHint: 'Flächenpreise berechnet für',
      budgetInputLabel: 'Einkaufsbudget ($)',
      quantityLabel: 'Menge',
      sendEstimateBtn: 'Projekt mit dieser Kalkulation anfragen',
      disclaimer: '* Vorläufige Kostenschätzung. Verbindliche Preise und Termine werden nach Besichtigung im Vertrag fixiert.',
    },
    footer: {
      kicker: 'Kontakt & Standort',
      title: 'Lassen Sie uns über Ihren Raum sprechen',
      subtitle: 'Besuchen Sie uns in unserem Studio oder vereinbaren Sie ein Online-Gespräch mit unserem Chefarchitekten.',
      addressLabel: 'Studioadresse',
      addressValue: 'Rischeljewska-Str. 28, Büro 12, Odesa',
      phoneLabel: 'Telefon',
      emailLabel: 'E-Mail',
      hoursLabel: 'Öffnungszeiten',
      hoursValue: 'Mo – Fr: 09:30 – 19:00 · Sa: nach Vereinbarung',
      mapTitle: 'Interaktive Studiokarte',
      mapSubtitle: 'Bezirk Prymorskyj · 5 Min. ab Opernhaus Odesa',
      zoomIn: 'Vergrößern',
      zoomOut: 'Verkleinern',
      centerPin: 'Auf Studio zentrieren',
      formTitle: 'Schnellanfrage',
      namePlaceholder: 'Ihr Name',
      phonePlaceholder: 'Telefonnummer',
      emailPlaceholder: 'E-Mail-Adresse',
      messagePlaceholder: 'Beschreiben Sie kurz Objekt, Fläche und Wunschtermin...',
      estimateAttached: 'Kalkulation beigefügt',
      submitBtn: 'Anfrage senden',
      successTitle: 'Vielen Dank – Anfrage erhalten',
      successText: 'Unser Projektleiter meldet sich innerhalb eines Werktags bei Ihnen.',
      newRequestBtn: 'Weitere Anfrage senden',
      errorRequired: 'Bitte geben Sie Ihren Namen sowie Telefon oder E-Mail an.',
      errorEmail: 'Bitte prüfen Sie die E-Mail-Adresse.',
      rights: 'Alle Rechte vorbehalten.',
      navigationTitle: 'Bereiche',
      socialsTitle: 'Netzwerke',
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      about: 'À propos',
      aboutStudio: 'Le Studio',
      aboutTeam: 'Équipe',
      aboutWorkflow: 'Méthode',
      aboutGuarantees: 'Garanties & Contrat',
      services: 'Services & Tarifs',
      works: 'Réalisations',
      examples: 'Exemples',
      objects: 'Espaces',
      steps: '5 Étapes',
      calculator: 'Calculateur',
      contacts: 'Contact',
      fullMenu: 'Menu',
      closeMenu: 'Fermer',
      languageLabel: 'Langue',
      languageAdaptationTitle: 'Adaptation linguistique active',
    },
    hero: {
      kicker: 'Studio d’architecture d’intérieur',
      ctaPrimary: 'Estimer le budget',
      ctaSecondary: 'Voir le projet',
      prevSlide: 'Projet précédent',
      nextSlide: 'Projet suivant',
      metrics: [
        { value: '12+', label: 'Années de pratique architecturale' },
        { value: '180+', label: 'Projets résidentiels & tertiaires livrés' },
        { value: '5', label: 'Étapes validées avant le début des travaux' },
        { value: '100%', label: 'Délais et honoraires garantis par contrat' },
      ],
    },
    about: {
      kicker: 'À propos',
      title: 'Des espaces où le calme prend forme architecturale',
      lead: 'Huge World of Design réunit ampleur de vision, rigueur technique et noblesse tactile des matériaux naturels.',
      tabs: {
        studio: '01 · Le Studio',
        team: '02 · L’Équipe',
        workflow: '03 · Méthode',
        guarantees: '04 · Garanties & Contrat',
      },
      studioBlock: {
        heading: 'La philosophie Huge World of Design',
        paragraphs: [
          'Nous concevons des intérieurs libérés du bruit visuel, pensés pour traverser les décennies avec justesse. Chaque projet s’ancre dans la vérité de la matière : travertin adouci, pierre calcaire, chêne fumé, bronze brossé et lin naturel.',
          'Pour nous, le design naît de l’architecture et des usages quotidiens. Avant de choisir une teinte ou un luminaire, nous étudions l’ensoleillement, l’acoustique, les circulations et les réseaux techniques.',
        ],
        pillars: [
          {
            index: '01',
            title: 'Vision globale',
            text: 'De la structure des cloisons et réseaux invisibles jusqu’au toucher d’une poignée de porte.',
          },
          {
            index: '02',
            title: 'Esthétique apaisée',
            text: 'Palettes monochromes chaleureuses, proportions rigoureuses et absence totale de surcharge.',
          },
          {
            index: '03',
            title: 'Justesse d’exécution',
            text: 'Nous prescrivons uniquement des matériaux réels disponibles dans l’enveloppe budgétaire validée.',
          },
        ],
      },
      teamBlock: {
        heading: 'Une équipe pluridisciplinaire sous une direction unique',
        subtitle: 'Chaque projet mobilise architectes, designers d’intérieur, artistes 3D, acheteurs et directeurs de travaux.',
        experienceLabel: 'Expérience',
        deliverablesLabel: 'Responsabilités',
      },
      workflowBlock: {
        heading: 'Une collaboration claire et structurée',
        subtitle: 'Aucun frais caché ni zone d’ombre : vous suivez l’avancement et validez chaque étape.',
        principles: [
          {
            index: '01',
            title: 'Interlocuteur unique',
            desc: 'Échanges, ajustements, planning et coordination des artisans sont centralisés par votre directeur de projet.',
          },
          {
            index: '02',
            title: 'Validation par jalons',
            desc: 'La 3D débute après validation des plans ; le dossier technique après approbation des planches d’ambiance.',
          },
          {
            index: '03',
            title: 'Sourcing réel dès l’esquisse',
            desc: 'Le cahier des coûts et références fournisseurs est établi parallèlement à la conception.',
          },
          {
            index: '04',
            title: 'Accompagnement chantier',
            desc: 'Briefing direct des artisans sur place et résolution rapide des imprévus techniques.',
          },
        ],
      },
      guaranteesBlock: {
        heading: 'Transparence juridique, contrat & garanties',
        subtitle: 'Chaque mission est encadrée par un contrat officiel fixant périmètre, calendrier et engagements.',
        clauses: [
          {
            index: '01',
            title: 'Honoraires contractuels fixes',
            detail: 'Les tarifs au m² et forfaits choisis sont figés à la signature sans révision en cours d’étude.',
          },
          {
            index: '02',
            title: 'Calendrier garanti',
            detail: 'Chacune des 5 étapes possède une date de remise contractuelle assortie de pénalités de retard.',
          },
          {
            index: '03',
            title: 'Règlement à l’avancement',
            detail: 'Paiements échelonnés déclenchés uniquement après votre validation écrite de l’étape livrée.',
          },
          {
            index: '04',
            title: 'Conformité réglementaire',
            detail: 'Plans conformes aux normes techniques et incendie ; réponses aux entreprises sous 24h en phase suivi.',
          },
        ],
      },
    },
    services: {
      kicker: 'Services & Tarifs',
      title: 'Une tarification lisible sans coûts cachés',
      subtitle: 'Commandez un accompagnement complet ou sélectionnez les prestations à intégrer au calculateur.',
      addToCalc: 'Ajouter au devis',
      addedToCalc: 'Ajouté au devis',
      goToCalc: 'Voir l’estimation',
    },
    works: {
      kicker: 'Réalisations',
      title: 'Projets livrés et études architecturales',
      subtitle: 'Chaque espace répond avec justesse aux contraintes du bâti, aux usages et aux objectifs patrimoniaux.',
      filters: {
        all: 'Tous',
        residential: 'Résidentiel',
        commercial: 'Commercial',
        investment: 'Investissement',
      },
      areaLabel: 'Surface',
      styleLabel: 'Style',
      taskLabel: 'Enjeu',
      solutionLabel: 'Réponse architecturale',
      materialsLabel: 'Matières clés',
      viewCase: 'Découvrir le projet',
      closeModal: 'Fermer',
    },
    examples: {
      kicker: 'Exemples de dossiers',
      title: 'Ce que vous recevez concrètement',
      subtitle: 'Découvrez le contenu de nos livrables : plans d’exécution millimétrés, schémas électriques et coffrets d’échantillons.',
      specsTitle: 'Contenu du dossier :',
      blueprintBadge: 'Extrait du livrable',
      previewLabel: 'Aperçu schématique',
    },
    objects: {
      kicker: 'Typologies d’espaces',
      title: 'Les biens que nous transformons',
      subtitle: 'Notre méthodologie s’adapte au confort privé, à la performance commerciale ou à la rentabilité locative.',
      allTab: 'Toutes catégories',
    },
    steps: {
      kicker: 'Méthodologie',
      title: 'Cinq étapes vers votre intérieur',
      guaranteeBanner: 'Chaque étape s’achève par une validation formelle — vous savez exactement ce que vous obtenez avant les travaux.',
      timelineTitle: 'Calendrier synthétique des étapes',
      durationLabel: 'Délai',
      resultLabel: 'Livrable',
    },
    calculator: {
      kicker: 'Calculateur interactif',
      title: 'Estimez le coût de votre projet',
      subtitle: 'Indiquez la surface, activez les prestations souhaitées ou choisissez un pack — l’estimation s’actualise en direct.',
      areaLabel: 'Surface du bien (m²)',
      presetsLabel: 'Packs rapides :',
      presets: {
        fullProject: 'Projet complet',
        turnkey: 'Projet + Achats + Suivi',
        planningOnly: 'Plan seul + Consultation',
        clearAll: 'Réinitialiser',
      },
      summaryTitle: 'Détail de l’estimation',
      selectedCount: 'Prestations retenues',
      emptyState: 'Sélectionnez au moins une prestation à gauche pour afficher le détail.',
      totalEstimate: 'Montant estimatif',
      estimatedDuration: 'Durée d’étude estimée',
      weeksUnit: 'sem.',
      perSqmHint: 'Tarifs au m² calculés pour',
      budgetInputLabel: 'Budget d’achats ($)',
      quantityLabel: 'Quantité',
      sendEstimateBtn: 'Demander un devis avec cette estimation',
      disclaimer: '* Estimation indicative. Les honoraires et délais définitifs sont arrêtés par contrat après visite.',
    },
    footer: {
      kicker: 'Contact & Localisation',
      title: 'Échangeons sur votre futur espace',
      subtitle: 'Rencontrons-nous dans notre studio ou en visioconférence avec notre architecte principal.',
      addressLabel: 'Adresse du studio',
      addressValue: '28 rue Rishelievska, bureau 12, Odesa',
      phoneLabel: 'Téléphone',
      emailLabel: 'E-mail',
      hoursLabel: 'Horaires',
      hoursValue: 'Lun – Ven : 09:30 – 19:00 · Sam : sur rendez-vous',
      mapTitle: 'Carte interactive du studio',
      mapSubtitle: 'Quartier Prymorskyi · 5 min de l’Opéra d’Odesa',
      zoomIn: 'Zoomer',
      zoomOut: 'Dézoomer',
      centerPin: 'Centrer sur le studio',
      formTitle: 'Formulaire de contact rapide',
      namePlaceholder: 'Votre nom',
      phonePlaceholder: 'Téléphone',
      emailPlaceholder: 'Adresse e-mail',
      messagePlaceholder: 'Décrivez brièvement le bien, la surface et vos délais...',
      estimateAttached: 'Estimation du calculateur jointe',
      submitBtn: 'Envoyer la demande',
      successTitle: 'Merci — Demande enregistrée',
      successText: 'Un directeur de projet Huge World of Design vous contactera sous 24 heures ouvrées.',
      newRequestBtn: 'Nouvelle demande',
      errorRequired: 'Veuillez renseigner votre nom et un moyen de contact.',
      errorEmail: 'Adresse e-mail invalide.',
      rights: 'Tous droits réservés.',
      navigationTitle: 'Navigation',
      socialsTitle: 'Réseaux sociaux',
    },
  },
  es: {
    nav: {
      home: 'Inicio',
      about: 'Nosotros',
      aboutStudio: 'El Estudio',
      aboutTeam: 'Equipo',
      aboutWorkflow: 'Cómo trabajamos',
      aboutGuarantees: 'Garantías y Contrato',
      services: 'Servicios y Precios',
      works: 'Obras',
      examples: 'Ejemplos',
      objects: 'Espacios',
      steps: '5 Pasos',
      calculator: 'Calculadora',
      contacts: 'Contacto',
      fullMenu: 'Menú',
      closeMenu: 'Cerrar',
      languageLabel: 'Idioma',
      languageAdaptationTitle: 'Adaptación de idioma activa',
    },
    hero: {
      kicker: 'Estudio de arquitectura y diseño de interiores',
      ctaPrimary: 'Calcular presupuesto',
      ctaSecondary: 'Ver proyecto',
      prevSlide: 'Proyecto anterior',
      nextSlide: 'Siguiente proyecto',
      metrics: [
        { value: '12+', label: 'Años de práctica arquitectónica' },
        { value: '180+', label: 'Espacios residenciales y comerciales ejecutados' },
        { value: '5', label: 'Fases de aprobación antes de iniciar la obra' },
        { value: '100%', label: 'Plazos y honorarios garantizados por contrato' },
      ],
    },
    about: {
      kicker: 'Sobre nosotros',
      title: 'Espacios donde la calma adopta forma arquitectónica',
      lead: 'Huge World of Design une amplitud conceptual, rigor técnico y la honestidad táctil de los materiales naturales.',
      tabs: {
        studio: '01 · El Estudio',
        team: '02 · Equipo',
        workflow: '03 · Cómo trabajamos',
        guarantees: '04 · Garantías y Contrato',
      },
      studioBlock: {
        heading: 'La filosofía de Huge World of Design',
        paragraphs: [
          'Diseñamos interiores libres de ruido visual que envejecen con elegancia. Cada proyecto parte de materiales nobles y auténticos: travertino apomazado, piedra caliza, roble ahumado, bronce mate y lino natural.',
          'Para nosotros el diseño comienza en la arquitectura y en el uso real del espacio. Antes de elegir un tono o luminaria, analizamos luz natural, acústica, ergonomía e instalaciones.',
        ],
        pillars: [
          {
            index: '01',
            title: 'Escala de pensamiento',
            text: 'Abordamos el espacio de forma integral: desde la tabiquería e instalaciones ocultas hasta el tacto de un tirador.',
          },
          {
            index: '02',
            title: 'Estética serena',
            text: 'Paletas monocromáticas cálidas, proporciones medidas y cero adornos superfluos.',
          },
          {
            index: '03',
            title: 'Precisión de ejecución',
            text: 'Proyectamos únicamente con materiales reales disponibles dentro del presupuesto aprobado.',
          },
        ],
      },
      teamBlock: {
        heading: 'Equipo multidisciplinar bajo una sola dirección',
        subtitle: 'Cada obra cuenta con especialistas dedicados desde el levantamiento láser hasta la entrega final.',
        experienceLabel: 'Experiencia',
        deliverablesLabel: 'Responsabilidad',
      },
      workflowBlock: {
        heading: 'Lógica de colaboración transparente',
        subtitle: 'Sin costes ocultos ni pasos difusos. Supervisas el avance y validas cada fase antes de continuar.',
        principles: [
          {
            index: '01',
            title: 'Director de proyecto único',
            desc: 'Toda comunicación, ajuste, cronograma y consulta de obra se centraliza en un único interlocutor.',
          },
          {
            index: '02',
            title: 'Aprobación por etapas',
            desc: 'Pasamos al 3D tras validar la distribución y a los planos constructivos tras aprobar moodboards y vistas.',
          },
          {
            index: '03',
            title: 'Presupuesto real desde el inicio',
            desc: 'Las listas de referencias y proveedores se elaboran en paralelo al diseño para evitar sorpresas en compras.',
          },
          {
            index: '04',
            title: 'Soporte cercano en obra',
            desc: 'Explicamos los encuentros complejos directamente al equipo constructor y resolvemos imprevistos con rapidez.',
          },
        ],
      },
      guaranteesBlock: {
        heading: 'Transparencia legal, contrato y garantías',
        subtitle: 'Cada proyecto se formaliza mediante contrato oficial con alcance, plazos y responsabilidades definidas.',
        clauses: [
          {
            index: '01',
            title: 'Honorarios cerrados por contrato',
            detail: 'El precio por metro cuadrado y los paquetes elegidos quedan fijados al firmar sin sobrecostes.',
          },
          {
            index: '02',
            title: 'Calendario con garantía de cumplimiento',
            detail: 'Cada una de las 5 fases tiene fechas exactas de entrega respaldadas contractualmente.',
          },
          {
            index: '03',
            title: 'Pagos por hitos aprobados',
            detail: 'Los pagos se dividen en tramos vinculados a la aceptación formal de cada fase entregada.',
          },
          {
            index: '04',
            title: 'Rigor normativo y respuesta en 24h',
            detail: 'Todos los planos cumplen normativas constructivas y contra incendios; en supervisión respondemos en menos de 24h.',
          },
        ],
      },
    },
    services: {
      kicker: 'Servicios y Precios',
      title: 'Estructura de servicios clara y transparente',
      subtitle: 'Contrata el ciclo completo de diseño o añade módulos individuales directamente a la calculadora.',
      addToCalc: 'Añadir al cálculo',
      addedToCalc: 'En la calculadora',
      goToCalc: 'Ir al cálculo',
    },
    works: {
      kicker: 'Nuestras Obras',
      title: 'Casos ejecutados y conceptuales',
      subtitle: 'Cada interior responde con precisión al entorno arquitectónico, al estilo de vida o a objetivos de inversión.',
      filters: {
        all: 'Todos',
        residential: 'Residencial',
        commercial: 'Comercial',
        investment: 'Inversión',
      },
      areaLabel: 'Superficie',
      styleLabel: 'Estilo',
      taskLabel: 'Reto',
      solutionLabel: 'Solución arquitectónica',
      materialsLabel: 'Materiales clave',
      viewCase: 'Ver detalle',
      closeModal: 'Cerrar',
    },
    examples: {
      kicker: 'Ejemplos de Proyectos',
      title: 'Qué documentación recibes exactamente',
      subtitle: 'Explora nuestros entregables: desde planos técnicos milimétricos y esquemas eléctricos hasta cajas físicas de muestras.',
      specsTitle: 'Contenido del álbum:',
      blueprintBadge: 'Ejemplo de entregable',
      previewLabel: 'Vista esquemática interactiva',
    },
    objects: {
      kicker: 'Espacios',
      title: 'Tipologías de inmuebles que diseñamos',
      subtitle: 'Adaptamos nuestra metodología al confort residencial, rendimiento comercial o rentabilidad de inversión.',
      allTab: 'Todas las categorías',
    },
    steps: {
      kicker: 'Proceso',
      title: 'Cinco pasos hacia tu interior',
      guaranteeBanner: 'Cada etapa finaliza con tu aprobación — sabes exactamente qué recibirás antes de empezar la obra.',
      timelineTitle: 'Resumen de etapas y plazos',
      durationLabel: 'Plazo',
      resultLabel: 'Resultado',
    },
    calculator: {
      kicker: 'Calculadora Interactiva',
      title: 'Calcula el presupuesto de tu proyecto',
      subtitle: 'Indica la superficie, activa o desactiva servicios o elige un paquete — el total se actualiza al instante.',
      areaLabel: 'Superficie del inmueble (m²)',
      presetsLabel: 'Paquetes rápidos:',
      presets: {
        fullProject: 'Proyecto de diseño completo',
        turnkey: 'Proyecto + Compras + Supervisión',
        planningOnly: 'Solo distribución + Consulta',
        clearAll: 'Limpiar selección',
      },
      summaryTitle: 'Desglose del cálculo',
      selectedCount: 'Servicios elegidos',
      emptyState: 'Selecciona al menos un servicio a la izquierda para ver el desglose.',
      totalEstimate: 'Total estimado',
      estimatedDuration: 'Plazo estimado de diseño',
      weeksUnit: 'sem.',
      perSqmHint: 'Tarifas por m² calculadas para',
      budgetInputLabel: 'Presupuesto de compras ($)',
      quantityLabel: 'Cantidad',
      sendEstimateBtn: 'Solicitar proyecto con este cálculo',
      disclaimer: '* Cálculo orientativo. El presupuesto y las fechas exactas se fijan por contrato tras visitar el inmueble.',
    },
    footer: {
      kicker: 'Contacto y Ubicación',
      title: 'Hablemos de tu futuro espacio',
      subtitle: 'Visítanos en nuestro estudio o agenda una reunión online con nuestro Arquitecto Principal.',
      addressLabel: 'Dirección del estudio',
      addressValue: 'C/ Rishelievska, 28, Of. 12, Odesa',
      phoneLabel: 'Teléfono',
      emailLabel: 'Correo electrónico',
      hoursLabel: 'Horario',
      hoursValue: 'Lun – Vie: 09:30 – 19:00 · Sáb: cita previa',
      mapTitle: 'Mapa interactivo del estudio',
      mapSubtitle: 'Distrito Prymorskyi · a 5 min de la Ópera de Odesa',
      zoomIn: 'Acercar',
      zoomOut: 'Alejar',
      centerPin: 'Centrar en el estudio',
      formTitle: 'Formulario de contacto rápido',
      namePlaceholder: 'Tu nombre',
      phonePlaceholder: 'Teléfono',
      emailPlaceholder: 'Correo electrónico',
      messagePlaceholder: 'Describe brevemente el inmueble, superficie y plazos deseados...',
      estimateAttached: 'Cálculo de la calculadora adjunto',
      submitBtn: 'Enviar solicitud',
      successTitle: 'Gracias — Solicitud recibida',
      successText: 'Un Director de Proyecto de Huge World of Design te contactará en menos de un día laborable.',
      newRequestBtn: 'Enviar otra solicitud',
      errorRequired: 'Por favor indica tu nombre y teléfono o correo.',
      errorEmail: 'Introduce un correo electrónico válido.',
      rights: 'Todos los derechos reservados.',
      navigationTitle: 'Secciones',
      socialsTitle: 'Redes sociales',
    },
  },
};
