export type Language = 'fr' | 'ar';

export interface TranslationSet {
  // Navigation
  home: string;
  about: string;
  products: string;
  history: string;
  contact: string;
  langSwitch: string;
  
  // Hero Section
  heroTitle1: string;
  heroTitle2: string;
  heroSubtitle: string;
  ctaButton: string;
  ctaProducts: string;
  passionConfiance: string;
  excellenceMotto: string;
  customResponse: string;

  // Key stats
  keyMetricsTitle: string;
  keyMetricsSubtitle: string;
  personnelLabel: string;
  personnelDesc: string;
  turnoverLabel: string;
  turnoverDesc: string;
  areaLabel: string;
  areaDesc: string;
  millionsDh: string;

  // Mission, Vision, Goal
  ourMissionTitle: string;
  ourMissionDesc: string;
  ourVisionTitle: string;
  ourVisionDesc: string;
  ourGoalTitle: string;
  ourGoalDesc: string;

  // History timeline
  historyTitle: string;
  historySubtitle: string;

  // Products Section
  productsTitle: string;
  productsSubtitle: string;
  imagePlaceholder: string;
  viewDetails: string;
  close: string;

  // Market
  marketTitle: string;
  marketSubtitle: string;
  targetMarketLabel: string;
  targetMarketDesc: string;
  clientSegmentsLabel: string;
  clientSegmentsDesc: string;

  // Strengths & Engagement
  strengthsTitle: string;
  strengthsSubtitle: string;
  teamExperienceTitle: string;
  teamExperienceDesc: string;
  innovationTitle: string;
  innovationDesc: string;
  productivityTitle: string;
  productivityDesc: string;
  corporateResponsibilityTitle: string;
  regionalValueTitle: string;
  regionalValueDesc: string;
  youthOpportunitiesTitle: string;
  youthOpportunitiesDesc: string;

  // Leadership Team
  teamTitle: string;
  teamSubtitle: string;
  commercialDirector: string;
  financialDirector: string;
  technicalDirector: string;

  // Projections
  futureTitle: string;
  futureSubtitle: string;
  futureProj1: string;
  futureProj1Desc: string;
  futureProj2: string;
  futureProj2Desc: string;

  // Contact & Footer
  contactTitle: string;
  contactSubtitle: string;
  addressLabel: string;
  commercialService: string;
  afterSalesService: string;
  legalNotice: string;
  capitalTitle: string;
  allRightsReserved: string;
  sendMessage: string;
  formName: string;
  formEmail: string;
  formPhone: string;
  formMessage: string;
  formSubmit: string;
  messageSuccess: string;
}

export interface ProductItem {
  id: string;
  name: { fr: string; ar: string };
  description: { fr: string; ar: string };
  features: { fr: string[]; ar: string[] };
  icon: string;
}

export interface TimelineItem {
  year: string;
  title: { fr: string; ar: string };
  description: { fr: string; ar: string };
}

export interface TeamMember {
  name: string;
  role: { fr: string; ar: string };
  bio: { fr: string; ar: string };
  avatarPlaceholderText: string;
  image?: string;
}

export interface TurnoverMetric {
  year: string;
  amount: number; // in Dirhams
  isForecast?: boolean;
}
