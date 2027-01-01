export type Locale = 'en' | 'mr';

export type PageKey = 'home' | 'about' | 'products' | 'testimonials' | 'contact';

export interface SiteCopy {
  langLabel: string;
  skipToContent: string;
  nav: Record<PageKey, string>;
  navCta: string;
  menuOpen: string;
  menuClose: string;
  logoAlt: string;

  seo: Record<
    PageKey,
    {
      title: string;
      description: string;
    }
  >;

  hero: {
    eyebrow: string;
    headline: string;
    subtext: string;
    primaryCta: string;
    secondaryCta: string;
    logoCaption: string;
    highlights: Array<{ label: string; value: string }>;
  };

  exportFlow: {
    eyebrow: string;
    heading: string;
    intro: string;
    disclaimer: string;
  };

  productsSection: {
    eyebrow: string;
    heading: string;
    intro: string;
    viewAll: string;
    photoComingSoon: string;
    photoNote: string;
    enquireButton: string;
  };

  audienceSection: {
    eyebrow: string;
    heading: string;
    intro: string;
    points: Array<{ title: string; body: string }>;
    cta: string;
  };

  pillarsSection: {
    eyebrow: string;
    heading: string;
    items: Array<{ number: string; title: string; body: string }>;
  };

  testimonialsSection: {
    eyebrow: string;
    heading: string;
    intro: string;
    emptyTitle: string;
    emptyBody: string;
    emptyCta: string;
    viewPage: string;
  };

  ctaBand: {
    eyebrow: string;
    heading: string;
    body: string;
    whatsappBtn: string;
    contactBtn: string;
  };

  aboutPage: {
    eyebrow: string;
    heading: string;
    intro: string;
    missionEyebrow: string;
    missionHeading: string;
    missionBody: string;
    approachHeading: string;
    approachItems: Array<{ title: string; body: string }>;
    leadershipEyebrow: string;
    leadershipHeading: string;
    roleLabel: string;
    baseLabel: string;
    contactCta: string;
    marketsHeading: string;
    certificationsHeading: string;
  };

  productsPage: {
    eyebrow: string;
    heading: string;
    intro: string;
    honestyNotice: string;
    catalogueHeading: string;
    catalogueComingSoon: string;
    downloadLabel: string;
    customEnquiryHeading: string;
    customEnquiryBody: string;
    customEnquiryCta: string;
  };

  testimonialsPage: {
    eyebrow: string;
    heading: string;
    intro: string;
  };

  contactPage: {
    eyebrow: string;
    heading: string;
    intro: string;
    detailsHeading: string;
    contactPersonLabel: string;
    phoneLabel: string;
    whatsappLabel: string;
    emailLabel: string;
    addressLabel: string;
    mapHeading: string;
    openInMaps: string;
    mapCaption: string;
    directWhatsappNote: string;
  };

  form: {
    heading: string;
    subheading: string;
    fields: {
      name: { label: string; placeholder: string; error: string };
      company: { label: string; placeholder: string };
      location: { label: string; placeholder: string; error: string };
      product: { label: string; placeholder: string; error: string };
      quantity: { label: string; placeholder: string };
      message: { label: string; placeholder: string };
    };
    otherOption: string;
    submitLabel: string;
    privacyNote: string;
    successTitle: string;
    successBody: string;
    reopenLink: string;
    greetingPrefix: string;
    whatsappFieldLabels: {
      name: string;
      company: string;
      location: string;
      product: string;
      quantity: string;
      message: string;
    };
  };

  floatingWhatsApp: {
    label: string;
    ariaLabel: string;
  };

  footer: {
    description: string;
    navHeading: string;
    contactHeading: string;
    languageHeading: string;
    rights: string;
    whatsappNote: string;
  };
}
