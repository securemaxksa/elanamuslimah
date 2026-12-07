import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';
import type {
  HeroSlide,
  CourseItem,
  EventItem,
  ServiceItem,
  BlogPost,
  Testimonial,
  SiteSettings,
  CustomPage,
  PageSection,
} from './types';
import {
  fallbackSlides,
  fallbackCourses,
  fallbackEvents,
  fallbackServices,
  fallbackPosts,
  fallbackTestimonials,
  fallbackSiteSettings,
} from '../data/fallback';

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID?.trim();
const dataset = import.meta.env.PUBLIC_SANITY_DATASET?.trim() || 'production';

export const isSanityConfigured = Boolean(projectId);

export const sanityClient = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion: '2025-01-01',
      useCdn: true,
    })
  : null;

const builder = sanityClient ? imageUrlBuilder(sanityClient) : null;

function resolveImage(source: unknown, fallbackPath: string, width = 1200): string {
  if (!source || !builder) return fallbackPath;
  if (typeof source === 'string') return source;
  try {
    return builder.image(source as Record<string, unknown>).width(width).auto('format').quality(80).url();
  } catch {
    return fallbackPath;
  }
}

const buildQueryCache = new Map<string, Promise<unknown>>();

async function safeFetch<T>(query: string): Promise<T | null> {
  if (!sanityClient) return null;
  if (import.meta.env.PROD && buildQueryCache.has(query)) {
    return buildQueryCache.get(query) as Promise<T | null>;
  }
  const req = sanityClient
    .fetch<T>(query)
    .catch((err) => {
      console.warn('[Sanity] Falling back to bundled data:', err);
      return null;
    });
  if (import.meta.env.PROD) {
    buildQueryCache.set(query, req);
  }
  return req;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const doc = await safeFetch<Record<string, any>>(`*[_type == "siteSettings"][0]`);
  if (!doc) return fallbackSiteSettings;
  return {
    instituteName: doc.instituteName || fallbackSiteSettings.instituteName,
    tagline: doc.tagline || fallbackSiteSettings.tagline,
    announcementBar: doc.announcementBar?.enabled
      ? {
          enabled: true,
          text: doc.announcementBar.text || '',
          href: doc.announcementBar.href || '/events',
        }
      : fallbackSiteSettings.announcementBar,
    whatsappCommunityUrl: doc.whatsappCommunityUrl || fallbackSiteSettings.whatsappCommunityUrl,
    kidsEnquiryWhatsappUrl: doc.kidsEnquiryWhatsappUrl || fallbackSiteSettings.kidsEnquiryWhatsappUrl,
    instagramUrl: doc.instagramUrl || fallbackSiteSettings.instagramUrl,
    facebookUrl: doc.facebookUrl || fallbackSiteSettings.facebookUrl,
    phones: Array.isArray(doc.phones) && doc.phones.length ? doc.phones : fallbackSiteSettings.phones,
    email: doc.email || fallbackSiteSettings.email,
    headquarters: doc.headquarters || fallbackSiteSettings.headquarters,
    adminStudioUrl: doc.adminStudioUrl || fallbackSiteSettings.adminStudioUrl,
  };
}

export async function getHeroSlides(): Promise<HeroSlide[]> {
  const docs = await safeFetch<Record<string, any>[]>(
    `*[_type == "heroSlide" && active != false] | order(order asc)`
  );
  if (!docs || docs.length === 0) return fallbackSlides;
  return docs.map((d, idx) => ({
    id: d._id || `slide-${idx}`,
    eyebrow: d.eyebrow || 'Elana Muslimah Institute',
    title: d.title || 'Explore Faith, Knowledge & Sisterhood',
    subtitle: d.subtitle || '',
    ctaLabel: d.ctaLabel || 'Explore Courses',
    ctaHref: d.ctaHref || '/courses',
    secondaryCtaLabel: d.secondaryCtaLabel,
    secondaryCtaHref: d.secondaryCtaHref,
    imageUrl: resolveImage(d.image, fallbackSlides[idx % fallbackSlides.length].imageUrl, 1400),
    imageAlt: d.imageAlt || d.title || 'Elana Muslimah banner',
    order: d.order ?? idx,
  }));
}

export async function getCourses(): Promise<CourseItem[]> {
  const docs = await safeFetch<Record<string, any>[]>(
    `*[_type == "course"] | order(featured desc, order asc, _createdAt desc)`
  );
  if (!docs || docs.length === 0) return fallbackCourses;
  return docs.map((d, idx) => ({
    slug: d.slug?.current || `course-${idx}`,
    title: d.title,
    subtitle: d.subtitle,
    summary: d.summary || '',
    description: d.description || d.summary || '',
    audience: Array.isArray(d.audience) && d.audience.length ? d.audience : ['sisters-youth'],
    trackLabels: Array.isArray(d.trackLabels) ? d.trackLabels : [],
    duration: d.duration || 'Flexible',
    schedule: d.schedule,
    startDate: d.startDate,
    ageGroup: d.ageGroup,
    language: d.language,
    feeLabel: d.feeLabel,
    instructor: d.instructor,
    imageUrl: resolveImage(d.image, fallbackCourses[idx % fallbackCourses.length].imageUrl, 900),
    registrationOpen: d.registrationOpen ?? true,
    tracks: Array.isArray(d.tracks) ? d.tracks : undefined,
    whatsappGroupUrl: d.whatsappGroupUrl,
    featured: Boolean(d.featured),
  }));
}

export async function getEvents(): Promise<EventItem[]> {
  const docs = await safeFetch<Record<string, any>[]>(
    `*[_type == "event"] | order(isUpcoming desc, order asc, _createdAt desc)`
  );
  if (!docs || docs.length === 0) return fallbackEvents;
  return docs.map((d, idx) => ({
    slug: d.slug?.current || `event-${idx}`,
    title: d.title,
    eventType: d.eventType === 'meet-greet' ? 'meet-greet' : 'online',
    summary: d.summary || '',
    description: d.description || d.summary || '',
    dateLabel: d.dateLabel || 'Upcoming',
    timeLabel: d.timeLabel || 'TBA',
    venueOrMode: d.venueOrMode || 'Online (Zoom)',
    speaker: d.speaker,
    audience: d.audience,
    feeLabel: d.feeLabel,
    imageUrl: resolveImage(d.image, fallbackEvents[idx % fallbackEvents.length].imageUrl, 900),
    registrationOpen: d.registrationOpen ?? true,
    isUpcoming: d.isUpcoming ?? true,
    whatsappGroupUrl: d.whatsappGroupUrl,
    highlights: Array.isArray(d.highlights) ? d.highlights : undefined,
  }));
}

export async function getServices(): Promise<ServiceItem[]> {
  const docs = await safeFetch<Record<string, any>[]>(
    `*[_type == "service"] | order(order asc)`
  );
  if (!docs || docs.length === 0) return fallbackServices;
  return docs.map((d, idx) => ({
    slug: d.slug?.current || `service-${idx}`,
    title: d.title,
    tagline: d.tagline || '',
    description: d.description || '',
    imageUrl: resolveImage(d.image, fallbackServices[idx % fallbackServices.length].imageUrl, 900),
    ctaLabel: d.ctaLabel || 'Register Now',
    ctaHref: d.ctaHref || `/register?type=service&program=${encodeURIComponent(d.slug?.current || d.title)}`,
    badge: d.badge,
  }));
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const docs = await safeFetch<Record<string, any>[]>(
    `*[_type == "blogPost"] | order(publishedAt desc)`
  );
  if (!docs || docs.length === 0) return fallbackPosts;
  return docs.map((d, idx) => ({
    slug: d.slug?.current || `post-${idx}`,
    title: d.title,
    publishedAt: d.publishedAt || '2025-09-09',
    category: d.category || 'Self-Reflection',
    excerpt: d.excerpt || '',
    body: Array.isArray(d.body)
      ? d.body.map((b: any) => (typeof b === 'string' ? b : b?.children?.map((c: any) => c.text).join('') || '')).filter(Boolean)
      : [d.excerpt || ''],
    imageUrl: resolveImage(d.image, fallbackPosts[idx % fallbackPosts.length].imageUrl, 900),
    author: d.author || 'Elana Muslimah',
  }));
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const docs = await safeFetch<Record<string, any>[]>(
    `*[_type == "testimonial"] | order(order asc)`
  );
  if (!docs || docs.length === 0) return fallbackTestimonials;
  return docs.map((d, idx) => ({
    id: d._id || `t-${idx}`,
    name: d.name || 'Sister',
    role: d.role || 'Student',
    quote: d.quote || '',
    category: d.category || 'sisters',
  }));
}

const RESERVED_CUSTOM_SLUGS = new Set([
  'about',
  'courses',
  'events',
  'services',
  'blog',
  'contact',
  'register',
  'admin',
  'api',
]);

export async function getCustomPages(): Promise<CustomPage[]> {
  const docs = await safeFetch<Record<string, any>[]>(
    `*[_type == "customPage" && defined(slug.current)] | order(_createdAt asc)`
  );
  if (!docs || docs.length === 0) return [];

  return docs
    .filter((d) => {
      const s = String(d.slug?.current || '').toLowerCase();
      return s && !RESERVED_CUSTOM_SLUGS.has(s);
    })
    .map((d) => {
      const rawSections = Array.isArray(d.sections) ? d.sections : [];
      const sections: PageSection[] = rawSections
        .map((sec: any): PageSection | null => {
          if (sec._type === 'richTextSection') {
            const blocks = (Array.isArray(sec.content) ? sec.content : []).map((b: any) => ({
              style: b.style || 'normal',
              listItem: b.listItem,
              text: Array.isArray(b.children)
                ? b.children.map((c: any) => c.text || '').join('')
                : '',
            })).filter((b: any) => b.text);
            return { type: 'richTextSection', heading: sec.heading, blocks };
          }
          if (sec._type === 'imageTextSection') {
            return {
              type: 'imageTextSection',
              heading: sec.heading || '',
              body: sec.body || '',
              imageUrl: resolveImage(sec.image, '/images/authentic-knowledge.webp', 900),
              imagePosition: sec.imagePosition === 'right' ? 'right' : 'left',
              ctaLabel: sec.ctaLabel,
              ctaHref: sec.ctaHref,
            };
          }
          if (sec._type === 'cardsSection') {
            return {
              type: 'cardsSection',
              heading: sec.heading,
              cards: (Array.isArray(sec.cards) ? sec.cards : []).map((c: any) => ({
                title: c.title || '',
                body: c.body || '',
              })),
            };
          }
          if (sec._type === 'ctaSection') {
            return {
              type: 'ctaSection',
              heading: sec.heading || '',
              body: sec.body,
              ctaLabel: sec.ctaLabel || 'Learn More',
              ctaHref: sec.ctaHref || '/register',
            };
          }
          return null;
        })
        .filter((s: PageSection | null): s is PageSection => s !== null);

      return {
        slug: String(d.slug.current).toLowerCase(),
        title: d.title || 'Page',
        description: d.description,
        showInHeader: Boolean(d.showInHeader),
        showInFooter: d.showInFooter !== false,
        navLabel: d.navLabel || d.title || 'Page',
        heroEyebrow: d.heroEyebrow,
        heroSubtitle: d.heroSubtitle,
        heroImageUrl: d.heroImage ? resolveImage(d.heroImage, '/images/hero-sisterhood.webp', 1200) : undefined,
        sections,
      };
    });
}
