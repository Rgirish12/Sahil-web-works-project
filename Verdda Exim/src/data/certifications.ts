import type { LocalizedText } from './company';

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  note?: LocalizedText;
}

/**
 * Future expansion: populate only once verified certifications are supplied.
 */
export const certifications: CertificationItem[] = [];
