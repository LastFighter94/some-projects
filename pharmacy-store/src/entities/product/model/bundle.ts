import { Stocks } from '@/pages/product-id/model';
import { CustomerProductPrice } from './price';
import { FileDto } from './file';

export interface BundleDto {
  id: string;
  name: string;
  url: string;
  prices?: CustomerProductPrice[];
  stocks: Stocks[];
  mainImage?: FileDto;
  productIds: string[];
}
