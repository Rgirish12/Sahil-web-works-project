import type { ImageMetadata } from 'astro';
import type { LocalizedText } from './company';

export type ProductCategoryKey = 'millet-grains' | 'stock-feed-supply';

export interface ProductItem {
  id: string;
  category: ProductCategoryKey;
  code: string;
  title: LocalizedText;
  summary: LocalizedText;
  statusNote: LocalizedText;
  specs: LocalizedText[];
  /** Drop real photos into src/assets/products/ and import them here later. */
  image?: ImageMetadata;
  imageAlt?: LocalizedText;
}

export interface ProductCategory {
  key: ProductCategoryKey;
  label: LocalizedText;
  description: LocalizedText;
}

export const productCategories: ProductCategory[] = [
  {
    key: 'millet-grains',
    label: {
      en: 'Millet Grains',
      mr: 'भरडधान्य (मिलेट्स)',
    },
    description: {
      en: 'Sourced for international B2B trade. Exact grain varieties, specifications, packaging, and minimum order quantities are confirmed on enquiry.',
      mr: 'आंतरराष्ट्रीय B2B व्यापारासाठी पुरवठा. अचूक प्रकार, तपशील, पॅकेजिंग आणि किमान ऑर्डर प्रमाण चौकशीअंती निश्चित केले जाते.',
    },
  },
  {
    key: 'stock-feed-supply',
    label: {
      en: 'Overseas Stock Feed Supply',
      mr: 'परदेशी पशुखाद्य पुरवठा',
    },
    description: {
      en: 'Bulk millet grain export supply tailored for overseas stock feeders. Grade, load volume, and documentation terms are discussed directly.',
      mr: 'परदेशी पशुखाद्य खरेदीदारांसाठी मोठ्या प्रमाणातील भरडधान्य निर्यात पुरवठा. प्रतवारी, प्रमाण आणि कागदपत्रांच्या अटी थेट चर्चेतून निश्चित केल्या जातात.',
    },
  },
];

/**
 * Intentionally contains only factual, confirmed portfolio categories.
 * Do not invent varieties, weights, moisture figures, HS codes, or MOQs.
 * Add individual varieties here once confirmed by Verdda Exim.
 */
export const products: ProductItem[] = [
  {
    id: 'export-millet-grains',
    category: 'millet-grains',
    code: 'VE-01',
    title: {
      en: 'Export-Grade Millet Grains',
      mr: 'निर्यातक्षम भरडधान्य (मिलेट्स)',
    },
    summary: {
      en: 'B2B supply of millet grains for global export buyers seeking clear communication and a structured trade process from sourcing to dispatch.',
      mr: 'स्पष्ट संवाद आणि सोप्या निर्यात प्रक्रियेची अपेक्षा असणाऱ्या जागतिक B2B खरेदीदारांसाठी भरडधान्याचा पुरवठा.',
    },
    statusNote: {
      en: 'Specific varieties, specifications, packaging & MOQ — to be confirmed on enquiry.',
      mr: 'अचूक प्रकार, तपशील, पॅकेजिंग आणि किमान ऑर्डर प्रमाण — चौकशीअंती निश्चित.',
    },
    specs: [
      {
        en: 'Varieties: To be confirmed with buyer',
        mr: 'प्रकार: खरेदीदाराशी चर्चा करून निश्चित',
      },
      {
        en: 'Packaging: To be confirmed per requirement',
        mr: 'पॅकेजिंग: गरजेनुसार निश्चित',
      },
      {
        en: 'MOQ: To be confirmed on enquiry',
        mr: 'किमान ऑर्डर प्रमाण: चौकशीअंती निश्चित',
      },
    ],
  },
  {
    id: 'overseas-stock-feed-millets',
    category: 'stock-feed-supply',
    code: 'VE-02',
    title: {
      en: 'Millets for Overseas Stock Feeders',
      mr: 'परदेशी पशुखाद्यासाठी भरडधान्य पुरवठा',
    },
    summary: {
      en: 'Dedicated export coordination for overseas stock feeders requesting bulk millet grain supply aligned to their commercial volume and destination.',
      mr: 'परदेशी पशुखाद्य खरेदीदारांच्या व्यावसायिक गरजेनुसार व ठिकाणानुसार मोठ्या प्रमाणात भरडधान्य निर्यात समन्वय.',
    },
    statusNote: {
      en: 'Feed-grade parameters, bag sizes & shipment terms — to be confirmed on enquiry.',
      mr: 'पशुखाद्य मानके, पिशवीचे आकार आणि रवानगी अटी — चौकशीअंती निश्चित.',
    },
    specs: [
      {
        en: 'Application: Overseas stock feeder requirements',
        mr: 'उपयोग: परदेशी पशुखाद्य गरजांसाठी',
      },
      {
        en: 'Volume & Format: Confirmed per shipment',
        mr: 'प्रमाण व स्वरूप: प्रत्येक ऑर्डरनुसार निश्चित',
      },
      {
        en: 'Documentation: Coordinated as required',
        mr: 'कागदपत्रे: आवश्यकतेनुसार समन्वय',
      },
    ],
  },
];

/**
 * Future expansion: set downloadable catalogue metadata once PDF is supplied.
 */
export interface CatalogueDocument {
  title: LocalizedText;
  href: string;
  updatedAt: string;
}

export const catalogues: CatalogueDocument[] = [];
