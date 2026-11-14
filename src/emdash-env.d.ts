// EmDash CMS Content Types
// This file defines the content collections for your EmDash CMS

import type { CollectionEntry } from "emdash";

// Site Settings Collection
export interface SiteSettings {
  siteName: string;
  siteDescription: string;
  logo: string;
  favicon: string;
  navigation: Array<{ label: string; link: string }>;
}

// Hero Section Collection
export interface HeroSection {
  title: string;
  subtitle: string;
  description: string;
  primaryCTA: string;
  secondaryCTA: string;
  backgroundImage: string;
  stats: Array<{ number: string; label: string }>;
}

// Features Collection
export interface Feature {
  icon: string;
  title: string;
  description: string;
}

// Showcase Collection
export interface ShowcaseItem {
  title: string;
  description: string;
  image: string;
  theme: string;
}

// Pricing Collection
export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  features: Array<string>;
  cta: string;
  highlighted: boolean;
}

// Testimonials Collection
export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

// Pages Collection
export interface Page {
  title: string;
  slug: string;
  content: string;
  published: boolean;
}

// All content collections
export interface Content {
  siteSettings: CollectionEntry<SiteSettings>;
  hero: CollectionEntry<HeroSection>;
  features: Array<CollectionEntry<Feature>>;
  showcase: Array<CollectionEntry<ShowcaseItem>>;
  pricing: Array<CollectionEntry<PricingPlan>>;
  testimonials: Array<CollectionEntry<Testimonial>>;
  pages: Array<CollectionEntry<Page>>;
}

// Content type for Astro components
declare module "emdash" {
  interface Content {
    siteSettings: CollectionEntry<SiteSettings>;
    hero: CollectionEntry<HeroSection>;
    features: Array<CollectionEntry<Feature>>;
    showcase: Array<CollectionEntry<ShowcaseItem>>;
    pricing: Array<CollectionEntry<PricingPlan>>;
    testimonials: Array<CollectionEntry<Testimonial>>;
    pages: Array<CollectionEntry<Page>>;
  }
}