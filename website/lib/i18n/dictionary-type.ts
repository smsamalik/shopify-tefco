export type Dictionary = {
  meta: {
    siteName: string;
    titleSuffix: string;
    defaultDescription: string;
  };
  nav: {
    services: string;
    ftl: string;
    ltl: string;
    vehicles: string;
    solutions: string;
    ownerOperators: string;
    about: string;
    contact: string;
    faq: string;
    track: string;
    menu: string;
    close: string;
  };
  cta: {
    bookShipment: string;
    requestQuote: string;
    joinOperator: string;
    getQuote: string;
    joinFleetNetwork: string;
    learnMore: string;
    viewAll: string;
    submit: string;
    submitRequest: string;
    submitApplication: string;
    next: string;
    back: string;
    requestVehicle: string;
    sendMessage: string;
    trackShipment: string;
    downloadSummary: string;
    startOver: string;
  };
  home: {
    hero: {
      eyebrow: string;
      headline: string;
      subhead: string;
    };
    bookingPanel: {
      title: string;
      subtitle: string;
      pickupCity: string;
      deliveryCity: string;
      pickupDate: string;
      shipmentType: string;
      vehicleType: string;
      cargoCategory: string;
      weight: string;
      contact: string;
      submit: string;
      disclaimer: string;
    };
    freightOptions: {
      title: string;
      subtitle: string;
    };
    vehicleCategories: {
      title: string;
      subtitle: string;
    };
    howItWorks: {
      title: string;
      subtitle: string;
      steps: string[];
    };
    coverage: {
      title: string;
      subtitle: string;
      body: string;
      cities: string[];
      note: string;
    };
    solutions: {
      title: string;
      body: string;
      points: string[];
    };
    whyChoose: {
      title: string;
      subtitle: string;
      items: { title: string; body: string }[];
    };
    operatorRecruit: {
      eyebrow: string;
      title: string;
      body: string;
      points: string[];
      cta: string;
    };
    faq: {
      title: string;
      subtitle: string;
    };
    finalCta: {
      title: string;
      body: string;
    };
  };
  ftlPage: {
    title: string;
    intro: string;
    suitableTitle: string;
    suitablePoints: string[];
    processTitle: string;
    ctaTitle: string;
    ctaBody: string;
  };
  ltlPage: {
    title: string;
    intro: string;
    suitableTitle: string;
    suitablePoints: string[];
    noteTitle: string;
    noteBody: string;
    ctaTitle: string;
    ctaBody: string;
  };
  servicesPage: {
    title: string;
    intro: string;
    listTitle: string;
    services: string[];
  };
  vehiclesPage: {
    title: string;
    intro: string;
    bestUse: string;
    typicalCargo: string;
    suitability: string;
    disclaimer: string;
  };
  solutionsPage: {
    title: string;
    intro: string;
    sections: { title: string; body: string }[];
  };
  ownerOperatorPage: {
    hero: {
      headline: string;
      subhead: string;
    };
    intro: string;
    benefitsTitle: string;
    benefits: string[];
    howToJoinTitle: string;
    steps: string[];
    requirementsTitle: string;
    requirementsBody: string;
    disclaimer: string;
    cta: string;
  };
  bookingForm: {
    title: string;
    steps: {
      type: string;
      route: string;
      cargo: string;
      vehicle: string;
      customer: string;
      review: string;
    };
    fields: Record<string, string>;
    options: Record<string, Record<string, string>>;
    review: {
      title: string;
      consentTerms: string;
      consentPrivacy: string;
    };
    success: {
      title: string;
      body: string;
      referenceLabel: string;
    };
  };
  quoteForm: {
    title: string;
    subtitle: string;
    fields: Record<string, string>;
    success: {
      title: string;
      body: string;
      referenceLabel: string;
    };
  };
  operatorForm: {
    title: string;
    subtitle: string;
    steps: {
      personal: string;
      vehicle: string;
      documents: string;
      consent: string;
    };
    fields: Record<string, string>;
    documents: {
      title: string;
      body: string;
      types: Record<string, string>;
      secureNote: string;
    };
    consent: {
      accuracy: string;
      verification: string;
      privacy: string;
      noGuarantee: string;
    };
    success: {
      title: string;
      body: string;
      referenceLabel: string;
    };
  };
  contactPage: {
    title: string;
    intro: string;
    addressTitle: string;
    emailTitle: string;
    phoneTitle: string;
    phonePlaceholder: string;
    formTitle: string;
    enquiryTypeLabel: string;
    enquiryTypes: Record<string, string>;
    success: string;
  };
  aboutPage: {
    title: string;
    intro: string;
    mission: string;
    valuesTitle: string;
    values: { title: string; body: string }[];
    twoMarketsTitle: string;
    twoMarkets: { title: string; body: string }[];
  };
  faqPage: {
    title: string;
    intro: string;
  };
  trackPage: {
    title: string;
    body: string;
    referenceLabel: string;
    placeholderNote: string;
  };
  legal: {
    termsTitle: string;
    privacyTitle: string;
    lastUpdated: string;
  };
  common: {
    optional: string;
    required: string;
    yes: string;
    no: string;
    subjectToAvailability: string;
    upload: string;
    uploadHint: string;
    remove: string;
    error: {
      generic: string;
      validation: string;
    };
  };
  footer: {
    tagline: string;
    quickLinks: string;
    services: string;
    company: string;
    legal: string;
    addressTitle: string;
    rightsReserved: string;
    crLabel: string;
    vatLabel: string;
    licenseLabel: string;
    pendingLabel: string;
  };
};
