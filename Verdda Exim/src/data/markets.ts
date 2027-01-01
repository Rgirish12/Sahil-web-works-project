import type { LocalizedText } from './company';

export interface ExportMarketItem {
  id: string;
  region: LocalizedText;
  note?: LocalizedText;
}

/**
 * Future expansion: populate only once confirmed export markets are supplied.
 */
export const exportMarkets: ExportMarketItem[] = [];
