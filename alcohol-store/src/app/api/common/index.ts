import { type FileDto } from '~/entities/product/model';
import { ImageFormatFromServer } from '@/app/api';

export const commonAdapter = {
  image: getImage,
};

function getImage(
  imageFormat: ImageFormatFromServer,
  serverImg?: FileDto,
): string {
  const {
    public: { apiMediaUrl },
  } = useRuntimeConfig();
  let result = '';

  if (apiMediaUrl) {
    result =
      serverImg &&
      serverImg.links &&
      imageFormat in serverImg.links &&
      serverImg.links[imageFormat]
        ? `${apiMediaUrl}/${serverImg.links[imageFormat]}`
        : '';
  }

  return result;
}
