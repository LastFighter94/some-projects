import { MultimediaFile } from '@/api/generated/multimedia';
import { ProductPhotoSizes } from '@/api/model/product';

export enum MultimediaGroup {
  catalogIcon = 'flex.catalog.group.icon', // иконка категории
  catalogImage = 'flex.catalog.group.image', // изображение категории
  productImage = 'flex.product.group.image', // изображение для товара
  productVideo = 'flex.product.group.video', // видео для товара
  productLabelIcon = 'flex.product.label.group.icon', // иконка лейбла
  productCertificate = 'flex.product.group.certificate', // сертификаты и инструкции для товара
  articlesPreviewImage = 'flex.cms.articles.preview.image', // превью статьи
  articlesImage = 'flex.cms.articles.image', // Картинки для статей
}

export interface MultimediaUploadResult {
  original: Array<MultimediaFile>
  formatted: MultimediaFormatted
  name: string
}

export interface MultimediaFormatted {
  [key: string]: string
}

export type Conversions = {
  [key in ProductPhotoSizes]?: {
    height: number,
    width: number,
    extension: 'webp',
  }
}
