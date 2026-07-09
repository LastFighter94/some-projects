import { type FileDto } from '~/entities/product/model';
import { ProductImageSizes } from '@/features/product/card/shared/image';
import { ImageFormatFromServer } from '@/app/api';

export default function getImageLink(
  apiMediaUrl: string,
  file: FileDto | null,
  size: ProductImageSizes | ImageFormatFromServer = ProductImageSizes.ORIGINAL,
): string {
  const { links = {} } = file || {};
  let image = '';

  if (size in links && links[size]) {
    image = links[size] as string;
  } else if (!(size in links) && typeof links === 'object') {
    const key = Object.keys(links)[0];
    if (key) {
      image = links[key as ProductImageSizes | ImageFormatFromServer] as string;
    }
  }

  return image ? `${apiMediaUrl}/${image}` : '/';
}
