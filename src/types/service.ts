export interface Service {
  id: string;
  slug: string;
  name: string;
  icon: string;
  shortDescription: string;
  fullDescription: string;
  priceRange: string;
  tiers: PricingTier[];
  deliverables: string[];
  techStack: string[];
  faqs: FAQ[];
  hardwareSpecs?: HardwareSpecs;
}

export interface PricingTier {
  level: 'basic' | 'standard' | 'premium';
  name: string;
  price: number;
  deliveryTime: string;
  revisions: number | string;
  features: string[];
  suitableFor: string[];
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface HardwareSpecs {
  processor: string;
  ram: string;
  storage: string;
  network: string;
  protection: string;
  availability: string;
}

export type ContactFormData = {
  name: string;
  email: string;
  service?: string;
  message: string;
};
