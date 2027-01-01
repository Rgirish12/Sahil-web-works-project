import type { LocalizedText } from './company';

export interface ExportStep {
  number: string;
  title: LocalizedText;
  description: LocalizedText;
  note: LocalizedText;
}

/**
 * High-level enquiry-to-dispatch flow for global millet grain export.
 * Order-specific timelines, documents, and trade terms are confirmed directly with each buyer.
 */
export const exportSteps: ExportStep[] = [
  {
    number: '01',
    title: {
      en: 'Share Requirement',
      mr: 'गरज कळवा',
    },
    description: {
      en: 'Send your millet grain requirement, expected quantity, and destination city or port over WhatsApp.',
      mr: 'तुमची भरडधान्य (मिलेट्स) गरज, अपेक्षित प्रमाण आणि अंतिम शहर किंवा बंदर व्हॉट्सॲपवर कळवा.',
    },
    note: {
      en: 'Direct B2B enquiry',
      mr: 'थेट B2B चौकशी',
    },
  },
  {
    number: '02',
    title: {
      en: 'Availability & Specs',
      mr: 'उपलब्धता व तपशील',
    },
    description: {
      en: 'We confirm product availability, suitable specifications, packaging format, and minimum order quantity.',
      mr: 'आम्ही उत्पादनाची उपलब्धता, योग्य तपशील, पॅकेजिंग प्रकार आणि किमान ऑर्डर प्रमाण निश्चित करतो.',
    },
    note: {
      en: 'Confirmed per order',
      mr: 'ऑर्डरनुसार निश्चिती',
    },
  },
  {
    number: '03',
    title: {
      en: 'Quotation & Terms',
      mr: 'दरपत्रक आणि अटी',
    },
    description: {
      en: 'Receive a clear quotation covering pricing, trade terms, and estimated schedule tailored to your shipment.',
      mr: 'तुमच्या ऑर्डरनुसार किंमत, व्यापार अटी आणि अंदाजित वेळापत्रकाचे स्पष्ट दरपत्रक मिळवा.',
    },
    note: {
      en: 'Transparent discussion',
      mr: 'स्पष्ट संवाद',
    },
  },
  {
    number: '04',
    title: {
      en: 'Preparation & Paperwork',
      mr: 'तयारी व कागदपत्रे',
    },
    description: {
      en: 'Consignment preparation, packing coordination, and applicable export documentation arranged with the buyer.',
      mr: 'माल तयार करणे, पॅकिंग समन्वय आणि आवश्यक निर्यात कागदपत्रांची प्रक्रिया खरेदीदाराशी चर्चा करून पूर्ण केली जाते.',
    },
    note: {
      en: 'Scope agreed upfront',
      mr: 'प्रक्रिया पूर्वनिश्चित',
    },
  },
  {
    number: '05',
    title: {
      en: 'Dispatch & Coordination',
      mr: 'रवानगी आणि समन्वय',
    },
    description: {
      en: 'Shipment dispatch updates and direct coordination maintained smoothly through handover.',
      mr: 'माल रवानगीचे अपडेट्स आणि प्रत्यक्ष सुपूर्द होईपर्यंत थेट व सुलभ समन्वय राखला जातो.',
    },
    note: {
      en: 'Local to international',
      mr: 'स्थानिक ते आंतरराष्ट्रीय',
    },
  },
];
