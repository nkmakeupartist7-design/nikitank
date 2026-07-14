export interface PortfolioItem {
  id: string;
  imageSrc: string;
  category: 'bridal' | 'engagement' | 'party' | 'reception' | 'before-after';
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  price: string;
  imageSrc: string;
  isPopular?: boolean;
  isPremium?: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  rating: number;
  text: string;
  location: string;
  date?: string;
  isUserSubmitted?: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface InstagramPost {
  id: string;
  url: string;
  imageSrc: string;
}
