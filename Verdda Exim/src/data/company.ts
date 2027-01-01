export interface LocalizedText {
  en: string;
  mr: string;
}

export const company = {
  name: 'Verdda Exim',
  tagline: {
    en: 'Connect Local to International',
    mr: 'स्थानिकतेला आंतरराष्ट्रीय स्तराशी जोडणारे',
  } satisfies LocalizedText,
  contactPerson: 'Arvind K Kotian',
  email: 'Arvindkotian28@gmail.com',

  /**
   * Note: Both numbers come from the client intake sheet.
   * Confirm which number is primary calling vs. WhatsApp before final publishing.
   */
  phoneDisplay: '+91 93724 37698',
  phoneHref: 'tel:+919372437698',
  whatsappDisplay: '+91 98205 86420',
  whatsappDigits: '919820586420',
  whatsappHref: 'tel:+919820586420',

  address: {
    line1: 'Kanjur Prasad CHSL, Plot No. 101, Flat No. 6',
    line2: 'Datar Colony, Bhandup East',
    cityPostal: 'Mumbai 400042',
    region: 'Maharashtra, India',
    full: 'Kanjur Prasad CHSL, Plot No. 101, Flat No. 6, Datar Colony, Bhandup East, Mumbai 400042, Maharashtra, India',
  },

  /** Replace with live production domain once purchased/confirmed */
  siteUrl: '' as string,

  map: {
    // Datar Colony, Bhandup East, Mumbai 400042
    embedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=72.9275%2C19.1395%2C72.9485%2C19.1550&layer=mapnik&marker=19.1472%2C72.9380',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Kanjur+Prasad+CHSL+Plot+No+101+Datar+Colony+Bhandup+East+Mumbai+400042',
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${company.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function getDefaultWhatsAppMessage(locale: 'en' | 'mr'): string {
  if (locale === 'mr') {
    return 'नमस्कार Verdda Exim, मला तुमच्या उत्पादनांमध्ये रस आहे. उत्पादन: / प्रमाण: / ठिकाण:';
  }
  return 'Hello Verdda Exim, I am interested in your products. Product: / Quantity: / Location:';
}

export function getProductWhatsAppMessage(
  locale: 'en' | 'mr',
  productTitle: string
): string {
  if (locale === 'mr') {
    return `नमस्कार Verdda Exim, मला "${productTitle}" याबद्दल अधिक माहिती हवी आहे. प्रमाण: / ठिकाण:`;
  }
  return `Hello Verdda Exim, I am interested in ${productTitle}. Quantity: / Location:`;
}
