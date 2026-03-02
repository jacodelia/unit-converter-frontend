/**
 * Model: ConversionModels.ts
 * Frontend data models for the unit converter application.
 */

export type ConversionCategory = 'length' | 'temperature' | 'area' | 'volume' | 'weight' | 'time';

export interface UnitInfo {
  key: string;
  label: string;
  symbol: string;
  aliases: string[];
}

export interface CategoryInfo {
  category: ConversionCategory;
  label: string;
  units: UnitInfo[];
}

export interface ConversionRequest {
  category: ConversionCategory;
  fromUnit: string;
  toUnit: string;
  value: number;
}

export interface ConversionResult {
  category: ConversionCategory;
  fromUnit: string;
  toUnit: string;
  fromValue: number;
  toValue: number;
  formula: string;
}

export interface SearchResult {
  category: ConversionCategory;
  fromUnit: UnitInfo;
  toUnit: UnitInfo;
}

export interface AuthToken {
  token: string;
  expiresIn: string;
  tokenType: string;
}

export interface QuickRef {
  fromValue: number;
  toValue: number;
  fromSymbol: string;
  toSymbol: string;
}

export const ALL_CATEGORIES: ConversionCategory[] = [
  'length', 'temperature', 'area', 'volume', 'weight', 'time',
];

/**
 * Model: NavigateResult
 * Returned by POST /api/navigate.
 */
export interface NavigateResult {
  matched: boolean;
  category: ConversionCategory | null;
  fromUnit: UnitInfo | null;
  toUnit: UnitInfo | null;
  /** Numeric value parsed from the query when present, e.g. "5 km → miles" → 5 */
  extractedValue: number | null;
  parsedQuery: string;
}
