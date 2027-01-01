import type { LocalizedText } from './company';

export interface TestimonialItem {
  id: string;
  quote: LocalizedText;
  author: string;
  company: string;
  location: string;
}

/**
 * No testimonials have been supplied yet.
 * Leave empty so the UI renders the honest "Client feedback coming soon" state.
 */
export const testimonials: TestimonialItem[] = [];
