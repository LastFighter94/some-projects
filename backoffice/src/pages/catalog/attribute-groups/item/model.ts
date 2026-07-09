import { AttributeInfoDto } from '@/api/generated/product';

export interface AttributeItem extends Omit<AttributeInfoDto, 'attributeId'> {
  id: string
}
