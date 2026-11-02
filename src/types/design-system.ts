/**
 * Design System Types for PRANYUS
 */

export type DomainType = "health" | "education" | "environment" | "livelihood";

export interface ColorToken {
  name: string;
  variable: string;
  hex: string;
  role: string;
  foregroundHex: string;
  contrastRatio: string;
  wcagRating: "AAA" | "AA" | "AA-large";
}

export interface TypographyToken {
  level: string;
  element: string;
  fontSize: string;
  lineHeight: string;
  weight: string;
  usage: string;
}

