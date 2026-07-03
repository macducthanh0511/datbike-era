export interface FAQItem {
  question: string;
  answer: string;
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  quote: string;
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  priceNote: string;
  highlighted: boolean;
  features: string[];
  notIncluded?: string[];
}

export interface SolutionBlock {
  icon: string;
  title: string;
  description: string;
}
