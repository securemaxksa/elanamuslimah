export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  imageUrl: string;
  imageAlt: string;
  order: number;
}

export interface CourseItem {
  slug: string;
  title: string;
  subtitle?: string;
  summary: string;
  description: string;
  audience: ('sisters-youth' | 'kids-teens' | 'open-enrollment' | 'archive')[];
  trackLabels: string[];
  duration: string;
  schedule?: string;
  startDate?: string;
  ageGroup?: string;
  language?: string;
  feeLabel?: string;
  instructor?: string;
  imageUrl: string;
  registrationOpen: boolean;
  tracks?: string[];
  whatsappGroupUrl?: string;
  featured?: boolean;
}

export interface EventItem {
  slug: string;
  title: string;
  eventType: 'online' | 'meet-greet';
  summary: string;
  description: string;
  dateLabel: string;
  timeLabel: string;
  venueOrMode: string;
  speaker?: string;
  audience?: string;
  feeLabel?: string;
  imageUrl: string;
  registrationOpen: boolean;
  isUpcoming: boolean;
  whatsappGroupUrl?: string;
  highlights?: string[];
}

export interface ServiceItem {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  imageUrl: string;
  ctaLabel: string;
  ctaHref: string;
  badge?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  publishedAt: string;
  category: string;
  excerpt: string;
  body: string[];
  imageUrl: string;
  author?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  category: 'sisters' | 'kids' | 'marriage';
}

export interface SiteSettings {
  instituteName: string;
  tagline: string;
  announcementBar?: {
    enabled: boolean;
    text: string;
    href: string;
  };
  whatsappCommunityUrl: string;
  kidsEnquiryWhatsappUrl: string;
  instagramUrl: string;
  facebookUrl: string;
  phones: string[];
  email: string;
  headquarters: string;
  adminStudioUrl: string;
}
