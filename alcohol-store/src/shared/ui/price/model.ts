export type PriceVariant = 'default' | 'outline';

export interface PriceProps {
  countFrom?: number;
  countTo?: number;
  price?: number;
  count?: number;
  variant?: PriceVariant;
}
